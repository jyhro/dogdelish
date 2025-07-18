import { Eye, EyeOff } from "lucide-react";
import { type FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router";
import type { UserTypes } from "shared";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Alert, AlertDescription } from "../components/ui/alert";
import {
	Card,
	CardHeader,
	CardTitle,
	CardContent,
	CardDescription,
} from "../components/ui/card";
import { SERVER_URL } from "@client/const";

interface LoginProps {
	setUser: (user: UserTypes | null) => void;
}

export default function Login({ setUser }: LoginProps) {
	const [formData, setFormData] = useState({
		email: "",
		password: "",
	});
	const [showPassword, setShowPassword] = useState(false);
	const [error, setError] = useState("");
	const [loading, setLoading] = useState(false);
	const navigate = useNavigate();

	const handleChange = (
		e: FormEvent & { target: { name: string; value: string } },
	) => {
		setFormData({
			...formData,
			[e.target.name]: e.target.value,
		});
	};

	const handleSubmit = async (e: FormEvent) => {
		e.preventDefault();
		setLoading(true);
		setError("");
		console.log(formData)

		try {
			const response = await fetch(`${SERVER_URL}/api/login`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(formData),
			});

			const data = await response.json();

			if (response.ok) {
				setUser(data.user);
				localStorage.setItem("user", JSON.stringify(data.user));
				navigate("/");
			} else {
				setError(data.error || "Error al iniciar sesión");
			}
		} catch (error) {
			setError("Error de conexión. Por favor, intenta de nuevo.");
			console.error("Error de conexión:", error);
		} finally {
			setLoading(false);
		}
	};

	return (
		<main className="flex items-center justify-center min-h-[92vh] overflow-hidden bg-gray-50">
			<section className="w-full max-w-md px-2 space-y-8">
				<div className="text-center">
					<h2 className="text-3xl font-bold text-gray-900">Iniciar Sesión</h2>
				</div>

				<Card>
					<CardHeader>
						<CardTitle>Bienvenido de vuelta</CardTitle>
						<CardDescription>
							Ingresa tus credenciales para acceder a tu cuenta
						</CardDescription>
					</CardHeader>
					<CardContent>
						<form onSubmit={handleSubmit} className="space-y-6">
							{error && (
								<Alert variant="destructive">
									<AlertDescription>{error}</AlertDescription>
								</Alert>
							)}

							<div className="space-y-2">
								<Label htmlFor="email">Correo electrónico</Label>
								<Input
									id="email"
									name="email"
									type="text"
									required
									value={formData.email}
									onChange={handleChange}
									placeholder="Ingresa tu correo electrónico"
								/>
							</div>

							<div className="space-y-2">
								<Label htmlFor="password">Contraseña</Label>
								<div className="relative">
									<Input
										id="password"
										name="password"
										type={showPassword ? "text" : "password"}
										required
										value={formData.password}
										onChange={handleChange}
										placeholder="Ingresa tu contraseña"
									/>
									<Button
										type="button"
										variant="ghost"
										size="sm"
										className="absolute top-0 right-0 h-full px-3 py-2 hover:bg-transparent"
										onClick={() => setShowPassword(!showPassword)}
									>
										{showPassword ? (
											<EyeOff className="w-4 h-4" />
										) : (
											<Eye className="w-4 h-4" />
										)}
									</Button>
								</div>
							</div>

							<Button type="submit" className="w-full" disabled={loading}>
								{loading ? "Iniciando sesión..." : "Iniciar Sesión"}
							</Button>
						</form>

						<p className="mt-4 text-sm text-gray-600">
							¿No tienes cuenta?{" "}
							<Link
								to="/registro"
								className="font-medium text-primary hover:text-primary/80"
							>
								Regístrate aquí
							</Link>
						</p>

						<div className="mt-4">
							<div className="relative">
								<div className="absolute inset-0 flex items-center">
									<div className="w-full border-t border-gray-300" />
								</div>
								<div className="relative flex justify-center text-sm">
									<span className="px-2 text-gray-500 bg-white">
										Cuenta de prueba
									</span>
								</div>
							</div>

							<div className="mt-4 space-y-2">
								<div className="p-3 text-sm text-gray-600 rounded-lg bg-gray-50">
									<p className="font-semibold">
										Credenciales de administrador:
									</p>
									<p>
										Correo Electrónico:{" "}
										<code className="px-1 bg-gray-200 rounded">admin@admin.com</code>
									</p>
									<p>
										Contraseña:{" "}
										<code className="px-1 bg-gray-200 rounded">admin123</code>
									</p>
								</div>
							</div>
						</div>
					</CardContent>
				</Card>
			</section>
		</main>
	);
}
