import { Router } from "express";
import { db, bankFreezeLogsTable, insertBankFreezeLogSchema } from "@workspace/db";

const router = Router();

router.post("/bank-freeze-logs", async (req, res) => {
  const parsed = insertBankFreezeLogSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ success: false, error: parsed.error.issues });
  }
  try {
    const [log] = await db.insert(bankFreezeLogsTable).values(parsed.data).returning();
    res.status(201).json({ success: true, data: log });
  } catch (err) {
    res.status(500).json({ success: false, error: "Failed to log bank freeze" });
  }
});

export default router;
