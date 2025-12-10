import { Router } from "express";
import { getPlumbersHandler } from "../controllers/plumberController";

const router = Router();

router.get("/", getPlumbersHandler);

export default router;
