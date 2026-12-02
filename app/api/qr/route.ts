import QRCode from "qrcode";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const data = new URL(request.url).searchParams.get("data");

  if (!data || data.length > 1024) {
    return new Response("Missing or oversized QR payload", { status: 400 });
  }

  try {
    const png = await QRCode.toBuffer(data, {
      type: "png",
      width: 480,
      margin: 1,
      errorCorrectionLevel: "M",
      color: { dark: "#0f172a", light: "#ffffff" },
    });

    return new Response(new Uint8Array(png), {
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return new Response("Could not generate QR code", { status: 500 });
  }
}
