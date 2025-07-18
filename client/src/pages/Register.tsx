import { Alert, AlertDescription } from "@client/components/ui/alert";
import { Button } from "@client/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@client/components/ui/card";
import { Checkbox } from "@client/components/ui/checkbox";
import { Input } from "@client/components/ui/input";
import { Label } from "@client/components/ui/label";
import { SERVER_URL } from "@client/const";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import type { UserTypes } from "shared";

interface RegisterProps {
	setUser: (user: UserTypes | null) => void;
}

export default function Register({ setUser }: RegisterProps) {
	const [formData, setFormData] = useState({
		username: "",
		email: "",
		password: "",
		confirmPassword: "",
		phone: "",
		is_premium: false,
	});
	const [showPassword, setShowPassword] = useState(false);
	const [showConfirmPassword, setShowConfirmPassword] = useState(false);
	const [error, setError] = useState("");
	const [loading, setLoading] = useState(false);
	const navigate = useNavigate();

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const { name, value, type, checked } = e.target;
		setFormData({
			...formData,
			[name]: type === "checkbox" ? checked : value,
		});
	};

	const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		setLoading(true);
		setError("");

		// Validaciones
		if (formData.password !== formData.confirmPassword) {
			setError("Las contraseñas no coinciden");
			setLoading(false);
			return;
		}

		if (formData.password.length < 6) {
			setError("La contraseña debe tener al menos 6 caracteres");
			setLoading(false);
			return;
		}

		try {
			const response = await fetch(`${SERVER_URL}/api/register`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					username: formData.username,
					email: formData.email,
					password: formData.password,
					phone: formData.phone,
					is_premium: formData.is_premium,
				}),
			});

			const data = await response.json();

			if (response.ok) {
				// Iniciar sesión automáticamente después del registro
				const loginResponse = await fetch("/api/users/login", {
					method: "POST",
					headers: {
						"Content-Type": "application/json",
					},
					body: JSON.stringify({
						username: formData.username,
						password: formData.password,
					}),
				});

				const loginData = await loginResponse.json();

				if (loginResponse.ok) {
					setUser(loginData.user);
					localStorage.setItem("user", JSON.stringify(loginData.user));
					navigate("/");
				}
			} else {
				setError(data.error || "Error al crear la cuenta");
			}
		} catch (error) {
			setError("Error de conexión. Por favor, intenta de nuevo");
			console.error("Error de conexión:", error);
		} finally {
			setLoading(false);
		}
	};

	return (
		<main className="flex items-center justify-center min-h-screen px-4 py-12 bg-gray-50 sm:px-6 lg:px-8">
			<section className="w-full max-w-md space-y-8">
				<div className="text-center">
					<h2 className="text-3xl font-bold text-gray-900">Crear Cuenta</h2>
					<p className="mt-2 text-sm text-gray-600">
						¿Ya tienes cuenta?{" "}
						<Link
							to="/login"
							className="font-medium text-primary hover:text-primary/80"
						>
							Inicia sesión aquí
						</Link>
					</p>
				</div>

				<Card>
					<CardHeader>
						<CardTitle>Únete a DogDelish</CardTitle>
						<CardDescription>
							Crea tu cuenta para acceder a todos nuestros servicios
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
								<Label htmlFor="username">Nombre de usuario</Label>
								<Input
									id="username"
									name="username"
									type="text"
									required
									value={formData.username}
									onChange={handleChange}
									placeholder="Elige un nombre de usuario"
								/>
							</div>

							<div className="space-y-2">
								<Label htmlFor="email">Correo electrónico</Label>
								<Input
									id="email"
									name="email"
									type="email"
									required
									value={formData.email}
									onChange={handleChange}
									placeholder="tu@email.com"
								/>
							</div>

							<div className="space-y-2">
								<Label htmlFor="phone">Teléfono (opcional)</Label>
								<Input
									id="phone"
									name="phone"
									type="tel"
									value={formData.phone}
									onChange={handleChange}
									placeholder="+1 (555) 123-4567"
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
										placeholder="Mínimo 6 caracteres"
									/>
									<Button
										type="button"
										variant="ghost"
										size="sm"
										className="absolute top-0 right-0 h-full px-3 py-2 cursor-pointer hover:bg-transparent"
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

							<div className="space-y-2">
								<Label htmlFor="confirmPassword">Confirmar contraseña</Label>
								<div className="relative">
									<Input
										id="confirmPassword"
										name="confirmPassword"
										type={showConfirmPassword ? "text" : "password"}
										required
										value={formData.confirmPassword}
										onChange={handleChange}
										placeholder="Repite tu contraseña"
									/>
									<Button
										type="button"
										variant="ghost"
										size="sm"
										className="absolute top-0 right-0 h-full px-3 py-2 hover:bg-transparent"
										onClick={() => setShowConfirmPassword(!showConfirmPassword)}
									>
										{showConfirmPassword ? (
											<EyeOff className="w-4 h-4" />
										) : (
											<Eye className="w-4 h-4" />
										)}
									</Button>
								</div>
							</div>

							<div className="flex items-center space-x-2">
								<Checkbox
									id="is_premium"
									name="is_premium"
									checked={formData.is_premium}
									onCheckedChange={(checked) =>
										setFormData({ ...formData, is_premium: checked === true })
									}
								/>
								<Label htmlFor="is_premium" className="text-sm">
									Quiero suscribirme al plan Premium ($29.99/mes)
								</Label>
							</div>

							{formData.is_premium && (
								<div className="p-4 border border-orange-200 rounded-lg bg-orange-50">
									<h4 className="mb-2 font-semibold text-orange-800">
										Plan Premium incluye:
									</h4>
									<ul className="space-y-1 text-sm text-orange-700">
										<li>• Asistente AI personalizado</li>
										<li>• Recomendaciones nutricionales</li>
										<li>• Descuentos exclusivos (15%)</li>
										<li>• Soporte prioritario</li>
									</ul>
								</div>
							)}

							<Button type="submit" className="w-full" disabled={loading}>
								{loading ? "Creando cuenta..." : "Crear Cuenta"}
							</Button>
						</form>
					</CardContent>
				</Card>
			</section>
		</main>
	);
}
