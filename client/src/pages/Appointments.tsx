/* eslint-disable react-hooks/exhaustive-deps */
import { type FormEvent, useEffect, useState } from "react";
import { useNavigate } from "react-router";
import type { AppointmentTypes, OrderStatus, UserTypes } from "shared";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "../components/ui/select";

import { Calendar, DollarSign, Heart, User } from "lucide-react";
import { Alert, AlertDescription } from "../components/ui/alert";
import { Input } from "../components/ui/input";

import { serviceTypes, timeSlots } from "@client/const";
import { Badge } from "../components/ui/badge";

export default function Appointments({ user }: { user: UserTypes | null }) {
	const [appointments, setAppointments] = useState<AppointmentTypes[]>([]);
	const [formData, setFormData] = useState({
		dog_name: "",
		dog_breed: "",
		dog_age: "",
		appointment_date: "",
		appointment_time: "",
		service_type: "",
		notes: "",
	});
	const [selectedDatePrice, setSelectedDatePrice] = useState(50);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");
	const [success, setSuccess] = useState("");
	const navigate = useNavigate();

	const fetchUserAppointments = async () => {
		try {
			const response = await fetch(`/api/appointments?user_id=${user?.id}`);
			const data = await response.json();

			if (response.ok) {
				setAppointments(data);
			}
		} catch (error) {
			console.error("Error fetching appointments:", error);
		}
	};

	// biome-ignore lint/correctness/useExhaustiveDependencies: <explanation>
	useEffect(() => {
		if (user) {
			fetchUserAppointments();
		}
	}, [user]);

	useEffect(() => {
		const fetchPricing = async (date: string) => {
			try {
				const response = await fetch(`/api/appointments/pricing/${date}`);
				const data = await response.json();

				if (response.ok) {
					setSelectedDatePrice(data.price);
				}
			} catch (error) {
				console.error("Error fetching pricing:", error);
			}
		};

		if (formData.appointment_date) {
			fetchPricing(formData.appointment_date);
		}
	}, [formData.appointment_date]);

	const handleChange = (
		e: FormEvent & { target: { name: string; value: string } },
	) => {
		setFormData({
			...formData,
			[e.target.name]: e.target.value,
		});
	};

	const handleSelectChange = (name: string, value: string) => {
		setFormData({
			...formData,
			[name]: value,
		});
	};

	const handleSubmit = async (e: FormEvent) => {
		e.preventDefault();

		if (!user) {
			navigate("/login");
			return;
		}

		setLoading(true);
		setError("");
		setSuccess("");

		try {
			const appointmentDateTime = `${formData.appointment_date} ${formData.appointment_time}:00`;

			const response = await fetch("/api/appointments", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					user_id: user.id,
					dog_name: formData.dog_name,
					dog_breed: formData.dog_breed,
					dog_age: Number(formData.dog_age) || null,
					appointment_date: appointmentDateTime,
					service_type: formData.service_type,
					notes: formData.notes,
				}),
			});

			const data = await response.json();

			if (response.ok) {
				setSuccess("¡Cita reservada exitosamente!");
				setFormData({
					dog_name: "",
					dog_breed: "",
					dog_age: "",
					appointment_date: "",
					appointment_time: "",
					service_type: "",
					notes: "",
				});
				fetchUserAppointments();
			} else {
				setError(data.error || "Error al reservar la cita");
			}
		} catch (error) {
			setError(`Error de conexión. Por favor, intenta de nuevo: ${error}`);
		} finally {
			setLoading(false);
		}
	};

	const getStatusColor = (
		status: OrderStatus
	) => {
		const colors = {
			pending: "bg-yellow-100 text-yellow-800",
			confirmed: "bg-green-100 text-green-800",
			completed: "bg-blue-100 text-blue-800",
			cancelled: "bg-red-100 text-red-800",
		};
		return colors[status] || "bg-gray-100 text-gray-800";
	};

	const getStatusText = (
		status: OrderStatus,
	) => {
		const texts = {
			pending: "Pendiente",
			confirmed: "Confirmada",
			completed: "Completada",
			cancelled: "Cancelada",
		};
		return texts[status] || status;
	};

	const formatDate = (dateString: string) => {
		return new Date(dateString).toLocaleDateString("es-ES", {
			year: "numeric",
			month: "long",
			day: "numeric",
			hour: "2-digit",
			minute: "2-digit",
		});
	};

	const today = new Date().toISOString().split("T")[0];

	if (!user) {
		return (
			<div className="flex items-center justify-center min-h-screen bg-gray-50">
				<Card className="w-full max-w-md">
					<CardHeader className="text-center">
						<Heart className="w-12 h-12 mx-auto mb-4 text-primary" />
						<CardTitle>Inicia Sesión</CardTitle>
						<CardDescription>
							Necesitas iniciar sesión para reservar una cita
						</CardDescription>
					</CardHeader>
					<CardContent>
						<Button
							onClick={() => navigate("/login")}
							className="w-full cursor-pointer"
						>
							Iniciar Sesión
						</Button>
					</CardContent>
				</Card>
			</div>
		);
	}

	return (
		<main className="min-h-screen py-8 bg-gray-50">
			<section className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
				<div className="mb-12 text-center">
					<h1 className="mb-4 text-4xl font-bold text-gray-900">
						Reservar Cita
					</h1>
					<p className="max-w-3xl mx-auto text-xl text-gray-600">
						Agenda una consulta personalizada para tu mascota con nuestros
						expertos en nutrición
					</p>
				</div>

				{/* Formulario de reserva */}
				<Card>
					<CardHeader>
						<CardTitle className="flex items-center">
							<Calendar className="w-5 h-5 mr-2" />
							Nueva Cita
						</CardTitle>
						<CardDescription>
							Completa la información para reservar tu cita
						</CardDescription>
					</CardHeader>
					<CardContent>
						<form onSubmit={handleSubmit} className="space-y-6">
							{error && (
								<Alert variant="destructive">
									<AlertDescription>{error}</AlertDescription>
								</Alert>
							)}

							{success && (
								<Alert className="border-green-200 bg-green-50">
									<AlertDescription className="text-green-800">
										{success}
									</AlertDescription>
								</Alert>
							)}

							<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
								<div className="space-y-2">
									<Label htmlFor="dog_name">Nombre del perro *</Label>
									<Input
										id="dog_name"
										name="dog_name"
										required
										value={formData.dog_name}
										onChange={handleChange}
										placeholder="Nombre de tu mascota"
									/>
								</div>

								<div className="space-y-2">
									<Label htmlFor="dog_breed">Raza</Label>
									<Input
										id="dog_breed"
										name="dog_breed"
										value={formData.dog_breed}
										onChange={handleChange}
										placeholder="Ej: Labrador, Golden Retriever"
									/>
								</div>
							</div>

							<div className="space-y-2">
								<Label htmlFor="dog_age">Edad (años)</Label>
								<Input
									id="dog_age"
									name="dog_age"
									type="number"
									min="0"
									max="25"
									value={formData.dog_age}
									onChange={handleChange}
									placeholder="Edad de tu mascota"
								/>
							</div>

							<div className="grid w-full grid-cols-1 grid-rows-1 gap-4 md:grid-cols-2">
								<div className="space-y-2">
									<Label htmlFor="appointment_date">Fecha *</Label>
									<Input
										id="appointment_date"
										name="appointment_date"
										className="w-full"
										type="date"
										required
										min={today}
										value={formData.appointment_date}
										onChange={handleChange}
									/>
								</div>

								<div className="space-y-2">
									<Label htmlFor="appointment_time">Hora *</Label>
									<Select
										value={formData.appointment_time}
										onValueChange={(value) =>
											handleSelectChange("appointment_time", value)
										}
									>
										<SelectTrigger>
											<SelectValue placeholder="Selecciona una hora" />
										</SelectTrigger>
										<SelectContent>
											{timeSlots.map((time) => (
												<SelectItem key={time} value={time}>
													{time}
												</SelectItem>
											))}
										</SelectContent>
									</Select>
								</div>
							</div>

							<div className="flex flex-col space-y-2">
								<Label htmlFor="service_type">Tipo de servicio *</Label>
								<Select
									value={formData.service_type}
									onValueChange={(value) =>
										handleSelectChange("service_type", value)
									}
								>
									<SelectTrigger>
										<SelectValue placeholder="Selecciona un servicio" />
									</SelectTrigger>
									<SelectContent>
										{serviceTypes.map((service) => (
											<SelectItem key={service.value} value={service.value}>
												<article className="flex flex-col items-start justify-center">
													<div className="font-medium">{service.label}</div>
													<div className="text-sm text-gray-500">
														{service.description}
													</div>
												</article>
											</SelectItem>
										))}
									</SelectContent>
								</Select>
							</div>

							<div className="space-y-2">
								<Label htmlFor="notes">Notas adicionales</Label>
								<Textarea
									id="notes"
									name="notes"
									value={formData.notes}
									onChange={handleChange}
									placeholder="Información adicional sobre tu mascota o consulta"
									rows={3}
								/>
							</div>

							{formData.appointment_date && (
								<div className="p-4 border border-orange-200 rounded-lg bg-orange-50">
									<div className="flex items-center justify-between">
										<div>
											<h4 className="font-semibold text-orange-800">
												Precio de la cita
											</h4>
											<p className="text-sm text-orange-700">
												{new Date(formData.appointment_date).toLocaleDateString(
													"es-ES",
													{ weekday: "long" },
												)}
											</p>
										</div>
										<div className="text-2xl font-bold text-orange-800">
											${selectedDatePrice}
										</div>
									</div>
								</div>
							)}

							<Button type="submit" className="w-full" disabled={loading}>
								{loading ? "Reservando..." : "Reservar Cita"}
							</Button>
						</form>
					</CardContent>
				</Card>

				<br />

				{/* Mis citas */}
				<div className="space-y-6">
					<Card>
						<CardHeader>
							<CardTitle className="flex items-center">
								<User className="w-5 h-5 mr-2" />
								Mis Citas
							</CardTitle>
							<CardDescription>
								Historial de tus citas reservadas
							</CardDescription>
						</CardHeader>
						<CardContent>
							{appointments.length === 0 ? (
								<p className="py-4 text-center text-gray-500">
									No tienes citas reservadas
								</p>
							) : (
								<div className="space-y-4">
									{appointments.map((appointment) => (
										<div key={appointment.id} className="p-4 border rounded-lg">
											<div className="flex items-start justify-between mb-2">
												<div>
													<h4 className="font-semibold">
														{appointment.dog_name}
													</h4>
													<p className="text-sm text-gray-600">
														{
															serviceTypes.find(
																(s) => s.value === appointment.service_type,
															)?.label
														}
													</p>
												</div>
												<Badge className={getStatusColor(appointment.status)}>
													{getStatusText(appointment.status)}
												</Badge>
											</div>
											<div className="space-y-1 text-sm text-gray-600">
												<div className="flex items-center">
													<Calendar className="w-4 h-4 mr-2" />
													{formatDate(appointment.appointment_date)}
												</div>
												<div className="flex items-center">
													<DollarSign className="w-4 h-4 mr-2" />$
													{appointment.price}
												</div>
											</div>
											{appointment.notes && (
												<p className="mt-2 text-sm italic text-gray-600">
													"{appointment.notes}"
												</p>
											)}
										</div>
									))}
								</div>
							)}
						</CardContent>
					</Card>

					{/* Información de precios */}
					<Card>
						<CardHeader>
							<CardTitle className="flex items-center">
								<DollarSign className="w-5 h-5 mr-2" />
								Precios por Día
							</CardTitle>
							<CardDescription>
								Nuestros precios varían según el día de la semana
							</CardDescription>
						</CardHeader>
						<CardContent>
							<div className="space-y-2">
								<div className="flex justify-between">
									<span>Lunes - Jueves</span>
									<span className="font-semibold">$50</span>
								</div>
								<div className="flex justify-between">
									<span>Viernes</span>
									<span className="font-semibold">$60</span>
								</div>
								<div className="flex justify-between">
									<span>Sábado - Domingo</span>
									<span className="font-semibold">$80</span>
								</div>
							</div>
							<p className="mt-4 text-sm text-gray-600">
								Los precios incluyen consulta completa y recomendaciones
								personalizadas.
							</p>
						</CardContent>
					</Card>
				</div>
			</section>
		</main>
	);
}
