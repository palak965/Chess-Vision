import { pgTable, serial, integer, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const bankFreezeLogsTable = pgTable("bank_freeze_logs", {
  id:           serial("id").primaryKey(),
  scanResultId: integer("scan_result_id"),
  bankId:       varchar("bank_id", { length: 20 }).notNull(),
  bankName:     varchar("bank_name", { length: 100 }).notNull(),
  contactedAt:  timestamp("contacted_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertBankFreezeLogSchema = createInsertSchema(bankFreezeLogsTable).omit({ id: true, contactedAt: true });
export type InsertBankFreezeLog = z.infer<typeof insertBankFreezeLogSchema>;
export type BankFreezeLog = typeof bankFreezeLogsTable.$inferSelect;
