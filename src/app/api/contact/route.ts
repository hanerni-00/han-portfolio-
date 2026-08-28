import { NextResponse } from "next/server";

function asString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "请求格式不正确。" }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ ok: false, error: "请求格式不正确。" }, { status: 400 });
  }

  const payload = body as Record<string, unknown>;
  const name = asString(payload.name);
  const email = asString(payload.email);
  const message = asString(payload.message);

  if (!name || !email || !message) {
    return NextResponse.json({ ok: false, error: "请填写完整信息。" }, { status: 400 });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: "邮箱格式不正确。" }, { status: 400 });
  }

  if (message.length > 2000) {
    return NextResponse.json({ ok: false, error: "留言过长。" }, { status: 400 });
  }

  console.info("[contact]", { name, email, message });

  return NextResponse.json({ ok: true });
}
