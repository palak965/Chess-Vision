import { Router } from "express";
import { db, scanResultsTable, insertScanResultSchema } from "@workspace/db";
import { desc } from "drizzle-orm";

const router = Router();

router.get("/scan-results", async (req, res) => {
  try {
    const limit = Math.min(Number(req.query.limit) || 10, 50);
    const results = await db
      .select()
      .from(scanResultsTable)
      .orderBy(desc(scanResultsTable.createdAt))
      .limit(limit);
    res.json({ success: true, data: results });
  } catch (err) {
    res.status(500).json({ success: false, error: "Failed to fetch scan results" });
  }
});

router.post("/scan-results", async (req, res) => {
  const parsed = insertScanResultSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ success: false, error: parsed.error.issues });
  }
  try {
    const [result] = await db.insert(scanResultsTable).values(parsed.data).returning();
    res.status(201).json({ success: true, data: result });
  } catch (err) {
    res.status(500).json({ success: false, error: "Failed to save scan result" });
  }
});

export default router;
