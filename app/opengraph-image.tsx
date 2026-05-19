import { ImageResponse } from "next/og";
import { brand } from "@/lib/content";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${brand.legalName} — ${brand.tagline}`;

export default async function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          color: "#fff",
          background:
            "linear-gradient(135deg, #1b2433 0%, #243040 55%, #2c3a4f 100%)",
          fontFamily:
            'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div
            style={{
              width: 80,
              height: 80,
              borderRadius: 14,
              background: "#fff",
              color: "#243040",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 900,
              fontSize: 36,
              letterSpacing: 2,
              boxShadow: "0 0 0 1px rgba(255,255,255,0.2)",
            }}
          >
            GAF
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: 1,
                textTransform: "uppercase",
              }}
            >
              {brand.legalName}
            </div>
            <div
              style={{
                fontSize: 16,
                color: "rgba(255,255,255,0.65)",
                textTransform: "uppercase",
                letterSpacing: 2,
              }}
            >
              Transport · Commission · Formation
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div
            style={{
              fontSize: 32,
              color: "#78b742",
              fontWeight: 600,
              letterSpacing: 1,
              textTransform: "uppercase",
            }}
          >
            {brand.tagline}
          </div>
          <div
            style={{
              fontSize: 84,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: -2,
            }}
          >
            Grandir ensemble.
          </div>
          <div
            style={{
              marginTop: 16,
              fontSize: 22,
              color: "rgba(255,255,255,0.7)",
              maxWidth: 900,
            }}
          >
            Commissionnaire de transport et centre de formation aux métiers
            de la logistique.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: 24,
            borderTop: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <div style={{ display: "flex", gap: 28, fontSize: 18 }}>
            {brand.kpis.map((k) => (
              <div
                key={k.label}
                style={{ display: "flex", flexDirection: "column" }}
              >
                <div style={{ fontWeight: 800, fontSize: 30 }}>{k.value}</div>
                <div
                  style={{
                    fontSize: 14,
                    color: "rgba(255,255,255,0.55)",
                    textTransform: "uppercase",
                    letterSpacing: 2,
                  }}
                >
                  {k.label}
                </div>
              </div>
            ))}
          </div>
          <div
            style={{
              fontSize: 18,
              color: "rgba(255,255,255,0.6)",
              letterSpacing: 1,
            }}
          >
            groupegaf.fr
          </div>
        </div>
      </div>
    ),
    size
  );
}
