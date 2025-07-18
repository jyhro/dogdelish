import { Router } from "express";
import { supabase } from "@server/db/connection";

const router = Router();

router.get("", async (req, res) => {
	const { user_id } = req.query;

	try {
		const { data, error } = await supabase
			.from("appointments")
			.select("*")
			.eq("user_id", Number(user_id));

		if (error) {
			res.status(500).json({ error: "Error fetching products" });
			return;
		}

		res.json(data);
	} catch (error) {
		console.error("Error fetching appointments", error);
		res.status(500).json({ error: "Internal server error" });
	}
});

router.get('/pricing/:date', (req, res) => {
	const { date } = req.params
	const formatedDate = new Date(date)
	// TODO: fix this route
})

export default router
