import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

import { admissionSession, school } from "@/config/school";

export const alt = `Admissions Open ${admissionSession.label} — ${school.name}, Ramgarh, District Samba, J&K`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const assets = join(process.cwd(), "assets/og");
const campus = readFile(join(assets, "campus.jpg"), "base64");
const logo = readFile(join(assets, "logo.png"), "base64");

export default async function OpenGraphImage() {
  const [campusData, logoData] = await Promise.all([campus, logo]);
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", position: "relative", background: "#061430" }}>
        <img
          src={`data:image/jpeg;base64,${campusData}`}
          alt=""
          width={1200}
          height={630}
          style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            display: "flex",
            background: "linear-gradient(90deg, rgba(6,20,48,0.96) 0%, rgba(6,20,48,0.85) 48%, rgba(6,20,48,0.2) 100%)",
          }}
        />
        <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 72px", width: 780 }}>
          <img src={`data:image/png;base64,${logoData}`} alt="" width={110} height={110} />
          <div
            style={{
              display: "flex",
              marginTop: 28,
              alignSelf: "flex-start",
              padding: "8px 20px",
              borderRadius: 999,
              border: "2px solid #ecc87f",
              color: "#ecc87f",
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: 3,
            }}
          >
            {`ADMISSIONS OPEN ${admissionSession.label}`}
          </div>
          <div style={{ display: "flex", marginTop: 26, color: "white", fontSize: 60, fontWeight: 700, lineHeight: 1.08 }}>
            {school.name}
          </div>
          <div style={{ display: "flex", marginTop: 22, color: "rgba(255,255,255,0.85)", fontSize: 28 }}>
            {`CBSE Affiliated · English Medium · Pre-Nursery to Class 9`}
          </div>
          <div style={{ display: "flex", marginTop: 10, color: "rgba(255,255,255,0.7)", fontSize: 24 }}>
            {"Ramgarh, District Samba, Jammu & Kashmir"}
          </div>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 10, display: "flex" }}>
          <div style={{ flex: 1, background: "#e07a2c" }} />
          <div style={{ flex: 1, background: "#ffffff" }} />
          <div style={{ flex: 1, background: "#2b8a43" }} />
          <div style={{ flex: 1, background: "#2b46a3" }} />
        </div>
      </div>
    ),
    size,
  );
}
