export type Message = { name: string; email: string; message: string };
export type Errors = Partial<Record<keyof Message, string>>;

export const limits: Record<keyof Message, number> = { name: 100, email: 200, message: 4000 };

/** Shared by the form and the server, so both apply the same rules. */
export function checkMessage(input: unknown): { value: Message; errors: Errors } {
  const raw = (typeof input === "object" && input !== null ? input : {}) as Record<string, unknown>;
  const text = (key: keyof Message) => (typeof raw[key] === "string" ? raw[key].trim() : "");
  const value: Message = { name: text("name").replace(/\s+/g, " "), email: text("email"), message: text("message") };
  const errors: Errors = {};
  if (!value.name) errors.name = "Enter your name.";
  else if (value.name.length > limits.name) errors.name = `Keep your name under ${limits.name} characters.`;
  if (!/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;".]{2,}$/.test(value.email) || value.email.length > limits.email)
    errors.email = "Enter a valid email, like name@example.com.";
  if (!value.message) errors.message = "Write a short message.";
  else if (value.message.length > limits.message) errors.message = `Keep your message under ${limits.message} characters.`;
  return { value, errors };
}
