import { pgTable, serial, text, boolean, integer, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const scanResultsTable = pgTable("scan_results", {
  id:        serial("id").primaryKey(),
  inputText: text("input_text").notNull(),
  hasImage:  boolean("has_image").notNull().default(false),
  score:     integer("score").notNull(),
  riskLevel: varchar("risk_level", { length: 20 }).notNull(),
  reasons:   text("reasons").array().notNull().default([]),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertScanResultSchema = createInsertSchema(scanResultsTable).omit({ id: true, createdAt: true });
export type InsertScanResult = z.infer<typeof insertScanResultSchema>;
export type ScanResult = typeof scanResultsTable.$inferSelect;
