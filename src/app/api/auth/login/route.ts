import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  TOKEN_COOKIE,
  TOKEN_MAX_AGE,
  signToken,
  verifyPassword,
  verifyToken,
} from "@/lib/auth";
import type { RowDataPacket } from "mysql2";
import { db } from "@/lib/db";
import { asString, jsonError, jsonOk, readJsonBody } from "@/lib/request";

export async function POST(request: Request) {
  const body = await readJsonBody(request);
  if (!body || typeof body !== "object") {
    return jsonError("请求格式不正确。");
  }

  const payload = body as Record<string, unknown>;
  const name = asString(payload.name);
  const password = asString(payload.password);

  if (!name || !password) {
    return jsonError("请填写用户名和密码。");
  }

  try {
    const [rows] = await db.execute<RowDataPacket[]>(
      "SELECT id, name, password FROM login WHERE name = ? LIMIT 1",
      [name],
    );

    const user = rows[0] as { id: number; name: string; password: string } | undefined;
    if (!user || !(await verifyPassword(password, user.password))) {
      return jsonError("用户名或密码错误。", 401);
    }

    const token = await signToken({ id: user.id, name: user.name });
    const response = jsonOk({ user: { id: user.id, name: user.name } });

    response.cookies.set(TOKEN_COOKIE, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: TOKEN_MAX_AGE,
    });

    return response;
  } catch (error) {
    console.error("[login]", error);
    return jsonError("登录失败，请检查数据库连接。", 500);
  }
}

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(TOKEN_COOKIE)?.value;

    if (!token) {
      return NextResponse.json({ ok: true, user: null });
    }

    const user = await verifyToken(token);
    return NextResponse.json({ ok: true, user });
  } catch (error) {
    console.error("[session]", error);
    return jsonError("读取登录状态失败。", 500);
  }
}

export async function DELETE() {
  const response = jsonOk({});
  response.cookies.set(TOKEN_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return response;
}
