import { Router, type IRouter } from "express";
import healthRouter from "./health";
import scamReportsRouter from "./scamReports";
import scanResultsRouter from "./scanResults";
import evidenceSubmissionsRouter from "./evidenceSubmissions";
import bankFreezeLogsRouter from "./bankFreezeLogs";

const router: IRouter = Router();

router.use(healthRouter);
router.use(scamReportsRouter);
router.use(scanResultsRouter);
router.use(evidenceSubmissionsRouter);
router.use(bankFreezeLogsRouter);

export default router;
