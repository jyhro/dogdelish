import { Router, type Request, type Response } from "express";
import type { AuthRequest } from "@shared/types";
import { db } from "@server/db/connection";

const router = Router();

router.get("/dashboard", async (req: AuthRequest, res: Response) => {
	const { user } = req;
	if (!user || !user.isAdmin) {
		res.status(403).json({ error: "Forbidden" });
		return;
	}
});

router.get("/health", (req: Request, res: Response) => {
	res.status(200).json({ status: "OK" });
});

export default router;
