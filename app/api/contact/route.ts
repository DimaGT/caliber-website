import { NextResponse } from "next/server";

const NAME_MAX = 120;
const CONTACT_MAX = 200;

type ContactBody = {
  name?: unknown;
  contact?: unknown;
  message?: unknown;
  source?: unknown;
};

function asTrimmedString(value: unknown, max: number): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > max) return null;
  return trimmed;
}

export async function POST(request: Request) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return NextResponse.json({ ok: false }, { status: 500 });
  }

  let body: ContactBody;
  try {
    body = (await request.json()) as ContactBody;
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const name = asTrimmedString(body.name, NAME_MAX);
  const contact = asTrimmedString(body.contact, CONTACT_MAX);
  const message = asTrimmedString(body.message, 2000);
  const source =
    typeof body.source === "string" && body.source.trim()
      ? body.source.trim()
      : "contact";

  if (!name || !contact) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const telegramData = [
    source === "insights"
      ? "New insights message"
      : "New contact form message",
    "",
    `Name: ${name}`,
    `Contact: ${contact}`,
    message ? `Message: ${message}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const telegramRes = await fetch(
    `https://api.telegram.org/bot${token}/sendMessage`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: telegramData,
      }),
    },
  );

  if (!telegramRes.ok) {
    return NextResponse.json({ ok: false }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
