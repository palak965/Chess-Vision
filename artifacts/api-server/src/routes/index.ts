import { Router, type IRouter } from "express";
import healthRouter from "./health";
import scamReportsRouter from "./scamReports";
import scanResultsRouter from "./scanResults";
import evidenceSubmissionsRouter from "./evidenceSubmissions";
import bankFreezeLogsRouter from "./bankFreezeLogs";
import statsRouter from "./stats";

const router: IRouter = Router();

router.use(healthRouter);
router.use(scamReportsRouter);
router.use(scanResultsRouter);
router.use(evidenceSubmissionsRouter);
router.use(bankFreezeLogsRouter);
router.use(statsRouter);

export default router;
