import bcrypt from "bcrypt";
import { Router } from "express";
import { supabase } from "@server/db/connection";
import type { UserTypes } from "@shared/types";
import jwt from "jsonwebtoken";

const router = Router();

export const loginRouter = router.post("/login", async (req, res) => {
	try {
		const { email, password } = req.body as {
			email: string;
			password: string;
		};

		if (!email || !password) {
			res.status(400).json({ error: "Missing credentials" });
			return;
		}

		const { data: userData, error: userError } = await supabase
			.from("users")
			.select("*")
			.eq("email", email)
			.single();

		if (userError || !userData) {
			res.status(500).json({ error: "User data not found" });
			return;
		}

		const token = jwt.sign(
			{
				id: userData.id,
				email: userData.email,
				is_admin: userData.is_admin, // Assuming you have an is_admin field
				is_premium: userData.is_premium, // Assuming you have an is_premium field
			},
			process.env.JWT_SECRET as string,
			{ expiresIn: "7d" },
		);

		res.status(200).json({
			token,
			user: {
				id: userData.id,
				email: userData.email,
				...userData,
			},
		});
	} catch (e) {
		res.status(500).json({ error: (e as Error).message });
	}
});

// Register endpoint
export const registerRouter = router.post("/register", async (req, res) => {
	try {
		const { username, email, password, phone, is_premium } = req.body as {
			username: string;
			email: string;
			password: string;
			phone: string;
			is_premium: boolean;
		};

		if (!email || !password) {
			res.status(400).json({ error: "Missing credentials" });
			return;
		}

		// Check if user already exists
		const { data: existingUser, error: existingUserError } = await supabase
			.from("users")
			.select("id")
			.eq("email", email)
			.single();

		if (existingUser && !existingUserError) {
			res.status(409).json({ error: "User already exists" });
			return;
		}

		const salt = await bcrypt.genSalt();
		const hashedPassword = await bcrypt.hash(password, salt);

		// Insert additional user data into users table
		const { data, error: insertError } = await supabase
			.from("users")
			.insert([
				{
					username: username,
					email: email,
					password: hashedPassword,
					phone: phone,
					is_premium: is_premium,
					is_admin: true,
				},
			])
			.select();

		if (insertError) {
			res.status(500).json({ error: "Failed to save user data" });
			return;
		}

		const insertedUser = Array.isArray(data) ? data[0] : data;
		const { data: userData } = await supabase
			.from("users")
			.select("*")
			.eq("id", insertedUser?.id)
			.single();

		// Generate JWT token
		const token = jwt.sign(
			{
				id: userData?.id,
				email: userData?.email,
				is_admin: userData?.is_admin,
				is_premium: userData?.is_premium,
			},
			process.env.JWT_SECRET as string,
			{ expiresIn: "7d" },
		);

		res.status(201).json({
			token,
			user: {
				id: userData?.id,
				email: userData?.email,
				...userData,
			},
		});
	} catch (e) {
		res.status(500).json({ error: (e as Error).message });
	}
});

export default router;
