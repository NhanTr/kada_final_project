import { env } from "cloudflare:workers";

type EarlyAccessPayload = {
  fullName?: unknown;
  contact?: unknown;
  businessName?: unknown;
  businessModel?: unknown;
  branchCount?: unknown;
  dailyOrders?: unknown;
  telegramUsername?: unknown;
  consent?: unknown;
  source?: unknown;
};

const contactPattern =
  /(^[^@\s]+@[^@\s]+\.[^@\s]+$)|(^[+0-9][0-9\s.-]{7,17}$)/;

function asText(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function normalizeContact(value: string) {
  if (value.includes("@")) return value.toLowerCase();
  return value.replace(/[\s.-]/g, "");
}

async function ensureSchema() {
  const database = env.DB;
  await database.batch([
    database
      .prepare(
        `CREATE TABLE IF NOT EXISTS early_access_signups (
          id TEXT PRIMARY KEY NOT NULL,
          full_name TEXT NOT NULL,
          contact TEXT NOT NULL,
          normalized_contact TEXT NOT NULL,
          business_name TEXT NOT NULL,
          business_model TEXT NOT NULL,
          branch_count INTEGER NOT NULL,
          daily_orders TEXT NOT NULL,
          telegram_username TEXT,
          consent INTEGER NOT NULL DEFAULT 1,
          source TEXT NOT NULL DEFAULT 'unknown',
          created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
        )`,
      ),
    database.prepare(
      "CREATE UNIQUE INDEX IF NOT EXISTS early_access_contact_unique ON early_access_signups (normalized_contact)",
    ),
    database.prepare(
      "CREATE INDEX IF NOT EXISTS early_access_created_at_idx ON early_access_signups (created_at)",
    ),
  ]);
}

export async function POST(request: Request) {
  let body: EarlyAccessPayload;

  try {
    body = (await request.json()) as EarlyAccessPayload;
  } catch {
    return Response.json({ error: "Dữ liệu không hợp lệ." }, { status: 400 });
  }

  const fullName = asText(body.fullName, 120);
  const contact = asText(body.contact, 160);
  const businessName = asText(body.businessName, 160);
  const businessModel = asText(body.businessModel, 80);
  const dailyOrders = asText(body.dailyOrders, 40);
  const telegramUsername = asText(body.telegramUsername, 40);
  const source = asText(body.source, 80) || "unknown";
  const branchCount = Number(body.branchCount);

  if (
    !fullName ||
    !contactPattern.test(contact) ||
    !businessName ||
    !businessModel ||
    !dailyOrders ||
    !Number.isInteger(branchCount) ||
    branchCount < 1 ||
    branchCount > 999 ||
    body.consent !== true
  ) {
    return Response.json(
      { error: "Vui lòng kiểm tra lại thông tin bắt buộc." },
      { status: 400 },
    );
  }

  if (
    telegramUsername &&
    !/^@?[A-Za-z0-9_]{5,32}$/.test(telegramUsername)
  ) {
    return Response.json(
      { error: "Telegram username không hợp lệ." },
      { status: 400 },
    );
  }

  try {
    await ensureSchema();
    await env.DB.prepare(
      `INSERT INTO early_access_signups (
        id, full_name, contact, normalized_contact, business_name,
        business_model, branch_count, daily_orders, telegram_username,
        consent, source
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
      .bind(
        crypto.randomUUID(),
        fullName,
        contact,
        normalizeContact(contact),
        businessName,
        businessModel,
        branchCount,
        dailyOrders,
        telegramUsername || null,
        1,
        source,
      )
      .run();

    return Response.json({ ok: true }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    if (
      message.includes("UNIQUE constraint failed") ||
      message.includes("early_access_contact_unique")
    ) {
      return Response.json(
        { error: "Thông tin liên hệ đã tồn tại." },
        { status: 409 },
      );
    }

    console.error("early_access_signup_failed", error);
    return Response.json(
      { error: "Không thể ghi nhận đăng ký lúc này." },
      { status: 500 },
    );
  }
}
