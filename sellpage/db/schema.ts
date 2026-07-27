import { sql } from "drizzle-orm";
import { index, integer, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";

export const earlyAccessSignups = sqliteTable(
  "early_access_signups",
  {
    id: text("id").primaryKey(),
    fullName: text("full_name").notNull(),
    contact: text("contact").notNull(),
    normalizedContact: text("normalized_contact").notNull(),
    businessName: text("business_name").notNull(),
    businessModel: text("business_model").notNull(),
    branchCount: integer("branch_count").notNull(),
    dailyOrders: text("daily_orders").notNull(),
    telegramUsername: text("telegram_username"),
    consent: integer("consent", { mode: "boolean" }).notNull().default(true),
    source: text("source").notNull().default("unknown"),
    createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  },
  (table) => [
    uniqueIndex("early_access_contact_unique").on(table.normalizedContact),
    index("early_access_created_at_idx").on(table.createdAt),
  ],
);
