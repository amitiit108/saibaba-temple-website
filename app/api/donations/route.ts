export async function POST(request: Request) {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.DONATIONS_FROM_EMAIL;
  const to = process.env.DONATIONS_TO_EMAIL;
  // Fail closed: never imply that an enquiry was sent without a configured delivery service.
  if (!key || !from || !to) return Response.json({ error: "Email service unavailable" }, { status: 503 });
  if (request.headers.get("origin") !== new URL(request.url).origin) return new Response(null, { status: 403 });
  if (!request.headers.get("content-type")?.startsWith("application/json")) return new Response(null, { status: 415 });
  let raw: string;
  try { raw = await request.text(); } catch { return new Response(null, { status: 400 }); }
  if (raw.length > 16000) return new Response(null, { status: 413 });
  let data: Record<string, unknown>;
  try { data = JSON.parse(raw); } catch { return new Response(null, { status: 400 }); }
  if (!data || typeof data !== "object") return new Response(null, { status: 400 });
  const limits = { name: 120, address: 1000, phone: 25, type: 150, description: 3000 };
  for (const [field, limit] of Object.entries(limits)) {
    if (typeof data[field] !== "string" || !data[field].trim() || data[field].length > limit) return new Response(null, { status: 400 });
  }
  if (data.consent !== "yes" || !/^[+0-9() -]{7,25}$/.test(data.phone as string)) return new Response(null, { status: 400 });
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], subject: "SSST donation-in-kind enquiry", text: Object.keys(limits).map(field => `${field.toUpperCase()}:\n${data[field]}`).join("\n\n") }),
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) return new Response(null, { status: 502 });
    return Response.json({ submitted: true });
  } catch { return new Response(null, { status: 502 }); }
}
