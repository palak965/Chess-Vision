import { Router } from "express";
import { db, scamReportsTable, scanResultsTable, evidenceSubmissionsTable, bankFreezeLogsTable } from "@workspace/db";
import { sql, count } from "drizzle-orm";

const router = Router();

router.get("/stats", async (_req, res) => {
  try {
    const [scamStats, scanStats, evidenceCount, bankCount] = await Promise.all([
      db.select({
        total:    count(),
        resolved: sql<number>`count(*) filter (where verified = true)`.mapWith(Number),
        pending:  sql<number>`count(*) filter (where verified = false)`.mapWith(Number),
        high:     sql<number>`count(*) filter (where risk_level = 'high')`.mapWith(Number),
        suspicious: sql<number>`count(*) filter (where risk_level = 'suspicious')`.mapWith(Number),
        low:      sql<number>`count(*) filter (where risk_level = 'low')`.mapWith(Number),
      }).from(scamReportsTable),
      db.select({
        total:    count(),
        high:     sql<number>`count(*) filter (where risk_level = 'high')`.mapWith(Number),
        suspicious: sql<number>`count(*) filter (where risk_level = 'suspicious')`.mapWith(Number),
        low:      sql<number>`count(*) filter (where risk_level = 'low')`.mapWith(Number),
      }).from(scanResultsTable),
      db.select({ total: count() }).from(evidenceSubmissionsTable),
      db.select({ total: count() }).from(bankFreezeLogsTable),
    ]);

    res.json({
      success: true,
      data: {
        reports: {
          total:      Number(scamStats[0]?.total ?? 0),
          resolved:   Number(scamStats[0]?.resolved ?? 0),
          pending:    Number(scamStats[0]?.pending ?? 0),
          byRisk: {
            high:       Number(scamStats[0]?.high ?? 0),
            moderate:   Number(scamStats[0]?.suspicious ?? 0),
            low:        Number(scamStats[0]?.low ?? 0),
          },
        },
        scans: {
          total:    Number(scanStats[0]?.total ?? 0),
          byRisk: {
            high:     Number(scanStats[0]?.high ?? 0),
            moderate: Number(scanStats[0]?.suspicious ?? 0),
            low:      Number(scanStats[0]?.low ?? 0),
          },
        },
        evidenceVaults: Number(evidenceCount[0]?.total ?? 0),
        bankFreezes:    Number(bankCount[0]?.total ?? 0),
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, error: "Failed to fetch stats" });
  }
});

export default router;
