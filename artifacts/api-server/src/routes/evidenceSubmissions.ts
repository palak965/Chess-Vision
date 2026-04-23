import { Router } from "express";
import { db, evidenceSubmissionsTable, insertEvidenceSubmissionSchema } from "@workspace/db";

const router = Router();

router.post("/evidence-submissions", async (req, res) => {
  const parsed = insertEvidenceSubmissionSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ success: false, error: parsed.error.issues });
  }
  try {
    const [submission] = await db.insert(evidenceSubmissionsTable).values(parsed.data).returning();
    res.status(201).json({ success: true, data: submission });
  } catch (err) {
    res.status(500).json({ success: false, error: "Failed to save evidence submission" });
  }
});

export default router;
