import { pgTable, serial, integer, text, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const evidenceSubmissionsTable = pgTable("evidence_submissions", {
  id:           serial("id").primaryKey(),
  scanResultId: integer("scan_result_id"),
  itemsChecked: text("items_checked").array().notNull().default([]),
  totalItems:   integer("total_items").notNull().default(5),
  referenceId:  varchar("reference_id", { length: 32 }).notNull().unique(),
  createdAt:    timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertEvidenceSubmissionSchema = createInsertSchema(evidenceSubmissionsTable).omit({ id: true, createdAt: true });
export type InsertEvidenceSubmission = z.infer<typeof insertEvidenceSubmissionSchema>;
export type EvidenceSubmission = typeof evidenceSubmissionsTable.$inferSelect;
