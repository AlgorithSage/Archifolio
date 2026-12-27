import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = `${profile.name}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#ffd60a", color: "#181714", padding: 64 }}>
      <div style={{ display: "flex", flexDirection: "column", fontSize: 148, lineHeight: 0.95, letterSpacing: -8 }}><span>{profile.firstName}</span><span>{profile.lastName}</span></div>
      <div style={{ display: "flex", fontSize: 36, background: "#181714", color: "#ffd60a", padding: "16px 24px", alignSelf: "flex-start" }}>{profile.role}</div>
    </div>, size);
}
