import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "./pages/Navbar";
import type { CartTypes, ProductTypes, UserTypes } from "@shared/types";
import Home from "./pages/Home";
import './app.css'
import Products from "./pages/Products";
import Appointments from "./pages/Appointments";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

export default function App() {
	const [user, setUser] = useState<UserTypes | null>(null);
	const [cart, setCart] = useState<CartTypes[]>([]); // Adjust type as needed

	useEffect(() => {
		const savedUser = localStorage.getItem("user");
		if (savedUser) {
			setUser(JSON.parse(savedUser));
		}

		// Cargar carrito desde localStorage
		const savedCart = localStorage.getItem("cart");
		if (savedCart) {
			setCart(JSON.parse(savedCart));
		}
	}, []);

	const addToCart = (product: ProductTypes, quantity = 1) => {
		const existingItem = cart.find((item) => item.id === product.id);
		let newCart: CartTypes[];

		if (existingItem) {
			newCart = cart.map((item) =>
				item.id === product.id
					? { ...item, quantity: item.quantity + quantity }
					: item,
			);
		} else {
			newCart = [...cart, { ...product, quantity }];
		}

		setCart(newCart);
		localStorage.setItem("cart", JSON.stringify(newCart));
	};

	const removeFromCart = (productId: number) => {
		const newCart = cart.filter((item) => item.id !== productId);
		setCart(newCart);
		localStorage.setItem("cart", JSON.stringify(newCart));
	};

	const updateCartQuantity = (productId: number, quantity: number) => {
		if (quantity <= 0) {
			removeFromCart(productId);
			return;
		}

		const newCart = cart.map((item) =>
			item.id === productId ? { ...item, quantity } : item,
		);
		setCart(newCart);
		localStorage.setItem("cart", JSON.stringify(newCart));
	};

  const clearCart = () => {
		setCart([]);
		localStorage.removeItem("cart");
	};

	return (
		<Router>
			<main className="min-h-screen bg-background text-primary">
				<Navbar user={user} setUser={setUser} cartItemsCount={cart.length} />
				<Routes>
					<Route path="/" element={<Home />} />
          <Route
						path="/products"
						element={<Products addToCart={addToCart} />}
					/>
					<Route path="/appointments" element={<Appointments user={user} />} />
					<Route path="/login" element={<Login setUser={setUser} />} />
					<Route path="/register" element={<Register setUser={setUser} />} />
					<Route path="/dashboard" element={<Dashboard user={user} />} />
					{/*
					<Route path="/admin" element={<AdminDashboard user={user} />} />
					<Route path="/asistente-ai" element={<AIAssistant user={user} />} />
					<Route
						path="/carrito"
						element={
							<Cart
								cart={cart}
								updateQuantity={updateCartQuantity}
								removeItem={removeFromCart}
								clearCart={clearCart}
								user={user}
							/>
						}
					/> */}
				</Routes>
			</main>
		</Router>
	);
}
