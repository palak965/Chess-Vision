import { Router } from "express";
import { db, scamReportsTable, insertScamReportSchema } from "@workspace/db";
import { desc } from "drizzle-orm";

const router = Router();

router.get("/scam-reports", async (req, res) => {
  try {
    const limit = Math.min(Number(req.query.limit) || 20, 100);
    const reports = await db
      .select()
      .from(scamReportsTable)
      .orderBy(desc(scamReportsTable.reportedAt))
      .limit(limit);
    res.json({ success: true, data: reports });
  } catch (err) {
    res.status(500).json({ success: false, error: "Failed to fetch scam reports" });
  }
});

router.post("/scam-reports", async (req, res) => {
  const parsed = insertScamReportSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ success: false, error: parsed.error.issues });
  }
  try {
    const [report] = await db.insert(scamReportsTable).values(parsed.data).returning();
    res.status(201).json({ success: true, data: report });
  } catch (err) {
    res.status(500).json({ success: false, error: "Failed to create scam report" });
  }
});

export default router;
