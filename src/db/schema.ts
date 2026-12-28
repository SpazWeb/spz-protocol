import { date, integer, pgTable, primaryKey, text } from "drizzle-orm/pg-core";

// Aggregate counts only. No request data, Discord accounts, or visitor identifiers.
export const traffic = pgTable("spz_daily_totals", {
  day: date("day").notNull().defaultNow(),
  page: text("page").notNull(),
  metric: text("metric").notNull(),
  total: integer("total").notNull().default(1),
}, (table) => [primaryKey({ columns: [table.day, table.page, table.metric] })]);
