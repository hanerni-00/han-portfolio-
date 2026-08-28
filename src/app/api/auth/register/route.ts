import type { ResultSetHeader, RowDataPacket } from "mysql2";
import { hashPassword } from "@/lib/auth";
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

  if (name.length < 2 || name.length > 50) {
    return jsonError("用户名长度应在 2 到 50 个字符之间。");
  }

  if (password.length < 6) {
    return jsonError("密码至少 6 位。");
  }

  try {
    const [rows] = await db.execute<RowDataPacket[]>(
      "SELECT id FROM login WHERE name = ? LIMIT 1",
      [name],
    );

    if (rows.length > 0) {
      return jsonError("用户名已存在。", 409);
    }

    const hashed = await hashPassword(password);
    const [result] = await db.execute<ResultSetHeader>(
      "INSERT INTO login (name, password) VALUES (?, ?)",
      [name, hashed],
    );

    return jsonOk({ user: { id: result.insertId, name } });
  } catch (error) {
    console.error("[register]", error);
    return jsonError("注册失败，请检查数据库连接。", 500);
  }
}
