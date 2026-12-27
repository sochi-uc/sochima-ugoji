import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Sochima Ugoji, full stack engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const photo = await readFile(join(process.cwd(), "public/images/sochima-share.jpg"), "base64");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", background: "#131210", color: "#f5f1ea", padding: 60, gap: 64 }}>
        <div style={{ display: "flex", background: "#f5f1ea", padding: 18, borderRadius: 32 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`data:image/jpeg;base64,${photo}`} alt="" width={380} height={475} style={{ borderRadius: 20 }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 44 }}>Sochima Ugoji</div>
          <div style={{ fontSize: 100, lineHeight: 1, marginTop: 20 }}>FULL STACK</div>
          <div style={{ fontSize: 100, lineHeight: 1, color: "#f26a35" }}>ENGINEER</div>
          <div style={{ fontSize: 30, marginTop: 28, color: "#b0a89d" }}>.NET, Python and React</div>
        </div>
      </div>
    ),
    size,
  );
}
