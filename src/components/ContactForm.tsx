"use client";

import { useState, type FormEvent } from "react";
import { checkMessage, limits, type Errors, type Message } from "@/lib/contact";
import { person } from "@/data/site";

const empty: Message = { name: "", email: "", message: "" };
const field =
  "w-full rounded-xl border bg-panel px-4 py-3 text-ink transition-colors placeholder:text-[#8f877c] hover:border-soft";

export function ContactForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  const mailto = `mailto:${person.email}?subject=${encodeURIComponent("Hello from your site")}&body=${encodeURIComponent(values.message)}`;

  function change(key: keyof Message, value: string) {
    const next = { ...values, [key]: value };
    setValues(next);
    if (errors[key]) setErrors({ ...errors, [key]: checkMessage(next).errors[key] });
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const result = checkMessage(values);
    setErrors(result.errors);
    const first = (["name", "email", "message"] as const).find((key) => result.errors[key]);
    if (first) {
      form.querySelector<HTMLElement>(`#contact-${first}`)?.focus();
      return;
    }
    setState("sending");
    try {
      const website = new FormData(form).get("website");
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...result.value, website }),
      });
      setState(response.ok ? "sent" : "failed");
      if (response.ok) setValues(empty);
    } catch {
      setState("failed");
    }
  }

  const props = (key: keyof Message) => ({
    id: `contact-${key}`,
    name: key,
    required: true,
    maxLength: limits[key],
    value: values[key],
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `contact-${key}-error` : undefined,
    className: `${field} ${errors[key] ? "border-orange" : "border-line"}`,
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => change(key, event.target.value),
  });
  const error = (key: keyof Message) =>
    errors[key] && (
      <p id={`contact-${key}-error`} className="mt-1.5 text-sm text-orange-bright">
        {errors[key]}
      </p>
    );

  return (
    <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="contact-name" className="mb-1.5 block text-sm font-semibold">Name</label>
        <input {...props("name")} autoComplete="name" />
        {error("name")}
      </div>
      <div>
        <label htmlFor="contact-email" className="mb-1.5 block text-sm font-semibold">Email</label>
        <input {...props("email")} type="email" autoComplete="email" placeholder="you@company.com" />
        {error("email")}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="contact-message" className="mb-1.5 block text-sm font-semibold">Message</label>
        <textarea {...props("message")} rows={5} placeholder="Tell me about the role or project" />
        {error("message")}
      </div>
      <div hidden>
        <label>
          Leave this empty <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 sm:col-span-2">
        <button
          type="submit"
          disabled={state === "sending"}
          className="h-12 whitespace-nowrap rounded-full bg-orange px-7 font-bold text-bg transition-[background-color,transform] hover:bg-orange-bright active:scale-[0.98] disabled:opacity-60"
        >
          {state === "sending" ? "Sending…" : "Send message"}
        </button>
        <p role="status" className="text-[0.95rem] text-soft">
          {state === "sent" && "Thanks, your message is on its way to me."}
          {state === "failed" && (
            <>
              That didn’t send. Your message is still here, so{" "}
              <a href={mailto} className="font-semibold text-ink underline underline-offset-4">email it to me instead</a>.
            </>
          )}
        </p>
      </div>
    </form>
  );
}
