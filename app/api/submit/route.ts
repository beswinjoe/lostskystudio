import nodemailer from "nodemailer";
const attempts = new Map<string, number[]>();
const fail = (status: number) => Response.json({ sent: false }, { status });
export async function POST(req: Request) {
  if (req.headers.get("content-type")?.split(";")[0] !== "application/json")
    return fail(400);
  if (Number(req.headers.get("content-length")) > 24000) return fail(413);
  const data = await req.json().catch(() => null);
  if (!data || data.companySite || !["pitch", "career"].includes(data.kind))
    return fail(400);
  const career = data.kind === "career";
  const fields = career
    ? ["name", "email", "role", "portfolio", "message"]
    : ["name", "email", "game", "link", "interest", "message"];
  const values: Record<string, string> = {};
  for (const key of fields) {
    const v = typeof data[key] === "string" ? data[key].trim() : "";
    const optional = key === "link" || (career && key === "message");
    if (!v && !optional) return fail(400);
    if (key !== "message" && /[\r\n]/.test(v)) return fail(400);
    if (
      v.length >
      (key === "message"
        ? 3000
        : key === "email"
          ? 254
          : ["link", "portfolio"].includes(key)
            ? 1024
            : 120)
    )
      return fail(400);
    if (v && (key === "link" || key === "portfolio")) {
      try {
        if (!/^https?:\/\//i.test(v) || !new URL(v).hostname) return fail(400);
      } catch {
        return fail(400);
      }
    }
    values[key] = v;
  }
  if (!/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(values.email))
    return fail(400);
  if (
    !career &&
    !["Sell my game", "Investment", "Open to either"].includes(values.interest)
  )
    return fail(400);
  const {
    STUDIO_INBOX,
    SMTP_USER,
    SMTP_PASS,
    SMTP_HOST = "smtp.gmail.com",
    SMTP_PORT = "465",
  } = process.env;
  if (!STUDIO_INBOX || !SMTP_USER || !SMTP_PASS) return fail(503);
  const now = Date.now();
  const client =
    req.headers.get("x-real-ip") ||
    req.headers.get("x-forwarded-for")?.split(",")[0] ||
    "local";
  for (const [key, list] of attempts)
    if (list[list.length - 1] < now - 600000) attempts.delete(key);
  const recent = (attempts.get(client) || []).filter((t) => t > now - 600000);
  if (recent.length >= 5) return fail(429);
  attempts.set(client, [...recent, now]);
  try {
    const transport = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT),
      secure: SMTP_PORT === "465",
      requireTLS: true,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
      connectionTimeout: 8000,
      socketTimeout: 15000,
    });
    const result = await transport.sendMail({
      from: SMTP_USER,
      to: STUDIO_INBOX,
      replyTo: values.email,
      subject: career
        ? "LostSky | Career application"
        : "LostSky | Game submission",
      text: fields
        .map((k) => k.toUpperCase() + "\n" + (values[k] || "—"))
        .join("\n\n"),
    });
    return result.accepted.length ? Response.json({ sent: true }) : fail(502);
  } catch {
    return fail(502);
  }
}
