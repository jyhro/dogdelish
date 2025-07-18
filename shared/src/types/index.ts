import type { Request } from "express";

export type ApiResponse = {
	// biome-ignore lint/suspicious/noExplicitAny: <explanation>
	result: Record<string, any> | undefined;
	length: number;
	page: number;
};

export type AuthRequest = Request & {
	user?: {
		id: string;
		email: string;
		isAdmin: boolean;
	};
};

export interface UserTypes {
	id: string;
	username: string;
	email: string;
	password: string;
	phone: string;
	is_premium: boolean;
	is_admin: boolean;
}

export interface CartTypes {
	id: number;
	quantity: number;
}

export interface ProductTypes {
	id: number
	name: string;
	description: string;
	price: number;
	category: "food" | "treats" | "supplements";
	image_url: string;
	stock: number;
	is_active: boolean;
}
