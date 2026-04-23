import { pgTable, serial, varchar, numeric, text, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const scamReportsTable = pgTable("scam_reports", {
  id:          serial("id").primaryKey(),
  type:        varchar("type", { length: 50 }).notNull(),
  amount:      numeric("amount", { precision: 14, scale: 2 }),
  city:        varchar("city", { length: 100 }),
  state:       varchar("state", { length: 100 }),
  description: text("description").notNull(),
  upiId:       varchar("upi_id", { length: 255 }),
  riskLevel:   varchar("risk_level", { length: 20 }).notNull(),
  verified:    boolean("verified").notNull().default(false),
  reportedAt:  timestamp("reported_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertScamReportSchema = createInsertSchema(scamReportsTable).omit({ id: true, reportedAt: true });
export type InsertScamReport = z.infer<typeof insertScamReportSchema>;
export type ScamReport = typeof scamReportsTable.$inferSelect;
