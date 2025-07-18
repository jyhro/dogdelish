import { Router } from "express";
import { db } from "@server/db/connection";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const router = Router();

router.get("/", async (req, res) => {
	const data = await db.query("SELECT * FROM Users");

	res.json(data.rows);
});

// Create a new user
// POST /users
// Body: { username: string, email: string, password: string, phone: string }
// Returns: { id: number, username: string, email: string, phone: string }
router.post("/", async (req, res) => {
	const { username, email, password, phone } = req.body;

	try {
    if (!username || !email || !password || !phone) {
      res.status(400).json({ error: "All fields are required" });
      return;
    }

    // Check if user already exists
    const existingUser = await db.query("SELECT * FROM Users WHERE email = $1", [email]);

    if (existingUser.rows.length > 0) {
      res.status(400).json({ error: "User already exists with this email" });
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await db.query(
			"INSERT INTO Users (username, email, password, phone) VALUES ($1, $2, $3, $4) RETURNING *",
			[username, email, hashedPassword, phone],
		);

    if (result.rows.length === 0) {
      res.status(500).json({ error: "Failed to create user" });
      return;
    }

		res.status(201).json(result.rows[0]);
	} catch (error) {
		console.error("Error creating user:", error);
		res.status(500).json({ error: "Internal server error" });
	}
});

// Get a user by ID
// GET /users/:id
// Returns: { id: number, username: string, email: string, phone: string }
router.get("/:id", async (req, res) => {
	const userId = Number.parseInt(req.params.id, 10);
	if (Number.isNaN(userId)) {
		res.status(400).json({ error: "Invalid user ID" });
		return;
	}
	try {
		const result = await db.query("SELECT * FROM Users WHERE id = $1", [
			userId,
		]);
		if (result.rows.length === 0) {
			res.status(404).json({ error: "User not found" });
			return;
		}
		res.json(result.rows[0]);
	} catch (error) {
		console.error("Error fetching user:", error);
		res.status(500).json({ error: "Internal server error" });
	}
});

// Update a user by ID
// PUT /users/:id
// Body: { username?: string, email?: string, password?: string, phone?: string }
// Returns: { id: number, username: string, email: string, phone: string }
router.put("/:id", async (req, res) => {
	const userId = Number.parseInt(req.params.id, 10);
	if (Number.isNaN(userId)) {
		res.status(400).json({ error: "Invalid user ID" });
		return;
	}
	const { username, email, password, phone } = req.body;

	try {
		const result = await db.query(
			"UPDATE Users SET username = $1, email = $2, password = $3, phone = $4 WHERE id = $5 RETURNING *",
			[username, email, password, phone, userId],
		);
		if (result.rows.length === 0) {
			res.status(404).json({ error: "User not found" });
			return;
		}
		res.json(result.rows[0]);
	} catch (error) {
		console.error("Error updating user:", error);
		res.status(500).json({ error: "Internal server error" });
	}
});

export default router;
