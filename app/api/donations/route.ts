export async function POST(request: Request) {
  const apiUrl = process.env.BBMS_API_URL?.replace(/\/+$/, "");
  const apiKey = process.env.DONATION_ENQUIRY_API_KEY;
  // Fail closed: never imply that an enquiry was sent without a configured backend endpoint.
  if (!apiUrl || !apiKey) return Response.json({ error: "Email service unavailable" }, { status: 503 });
  if (request.headers.get("origin") !== new URL(request.url).origin) return new Response(null, { status: 403 });
  if (!request.headers.get("content-type")?.startsWith("application/json")) return new Response(null, { status: 415 });
  let raw: string;
  try { raw = await request.text(); } catch { return new Response(null, { status: 400 }); }
  if (raw.length > 16000) return new Response(null, { status: 413 });
  let data: Record<string, unknown>;
  try { data = JSON.parse(raw); } catch { return new Response(null, { status: 400 }); }
  if (!data || typeof data !== "object") return new Response(null, { status: 400 });
  const limits = { name: 120, address: 1000, phone: 25, type: 150, description: 3000 };
  const payload: Record<string, string> = { consent: "yes" };
  for (const [field, limit] of Object.entries(limits)) {
    if (typeof data[field] !== "string" || !data[field].trim() || data[field].length > limit) return new Response(null, { status: 400 });
    payload[field] = data[field].trim();
  }
  if (data.consent !== "yes" || !/^[+0-9() -]{7,25}$/.test(payload.phone)) return new Response(null, { status: 400 });
  try {
    const response = await fetch(`${apiUrl}/api/v1/donation-enquiries`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Donation-API-Key": apiKey,
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) return new Response(null, { status: response.status === 503 ? 503 : 502 });
    return Response.json({ submitted: true });
  } catch { return new Response(null, { status: 502 }); }
}
