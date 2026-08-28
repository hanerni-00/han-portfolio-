import mysql from "mysql2/promise";

const globalForDb = globalThis as typeof globalThis & {
  dbPool?: mysql.Pool;
};

function createPool() {
  return mysql.createPool({
    host: process.env.DB_HOST ?? "localhost",
    port: Number(process.env.DB_PORT ?? 3306),
    user: process.env.DB_USER ?? "root",
    password: process.env.DB_PASSWORD ?? "",
    database: process.env.DB_NAME ?? "user",
    waitForConnections: true,
    connectionLimit: 10,
  });
}

export const db = globalForDb.dbPool ?? createPool();

if (process.env.NODE_ENV !== "production") {
  globalForDb.dbPool = db;
}
