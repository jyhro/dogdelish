import { Badge } from "@client/components/ui/badge";
import { Button } from "@client/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@client/components/ui/card";
import { Crown, User } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import type { OrderStatus, OrderTypes, UserTypes } from "shared";

interface DashboardProps {
	user: UserTypes | null;
}

export default function Dashboard({ user }: DashboardProps) {
	const [orders, setOrders] = useState<OrderTypes[]>([]);
	const [appointments, setAppointments] = useState([]);
	const [aiRecommendations, setAiRecommendations] = useState([]);
	const [loading, setLoading] = useState(true);
	const navigate = useNavigate();

	useEffect(() => {
		if (user) {
			fetchUserData();
		}
	}, [user]);

	const fetchUserData = async () => {
		try {
			// Fetch orders
			const ordersResponse = await fetch(`/api/orders?user_id=${user?.id}`);
			if (ordersResponse.ok) {
				const ordersData = await ordersResponse.json();
				setOrders(ordersData);
			}

			// Fetch appointments
			const appointmentsResponse = await fetch(
				`/api/appointments?user_id=${user?.id}`,
			);
			if (appointmentsResponse.ok) {
				const appointmentsData = await appointmentsResponse.json();
				setAppointments(appointmentsData);
			}

			// Fetch AI recommendations if premium
			if (user?.is_premium) {
				const aiResponse = await fetch(
					`/api/ai-assistant/recommendations/${user.id}`,
				);
				if (aiResponse.ok) {
					const aiData = await aiResponse.json();
					setAiRecommendations(aiData);
				}
			}
		} catch (error) {
			console.error("Error fetching user data:", error);
		} finally {
			setLoading(false);
		}
	};

	const getStatusColor = (status: OrderStatus) => {
		const colors = {
			pending: "bg-yellow-100 text-yellow-800",
			confirmed: "bg-green-100 text-green-800",
			completed: "bg-blue-100 text-blue-800",
			cancelled: "bg-red-100 text-red-800",
			shipped: "bg-purple-100 text-purple-800",
			delivered: "bg-green-100 text-green-800",
		};
		return colors[status] || "bg-gray-100 text-gray-800";
	};

	const getStatusText = (status: OrderStatus) => {
		const texts = {
			pending: "Pendiente",
			confirmed: "Confirmado",
			completed: "Completado",
			cancelled: "Cancelado",
			shipped: "Enviado",
			delivered: "Entregado",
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

	const calculateTotalSpent = () => {
		return orders
			.reduce((total, order) => total + order.total_amount, 0)
			.toFixed(2);
	};

	if (!user) {
		return (
			<div className="flex items-center justify-center min-h-screen bg-gray-50">
				<Card className="w-full max-w-md">
					<CardHeader className="text-center">
						<User className="w-12 h-12 mx-auto mb-4 text-primary" />
						<CardTitle>Inicia Sesión</CardTitle>
						<CardDescription>
							Necesitas iniciar sesión para acceder a tu dashboard
						</CardDescription>
					</CardHeader>
					<CardContent>
						<Button onClick={() => navigate("/login")} className="w-full">
							Iniciar Sesión
						</Button>
					</CardContent>
				</Card>
			</div>
		);
	}

	if (loading) {
		return (
			<div className="flex items-center justify-center min-h-screen bg-gray-50">
				<div className="text-center">
					<div className="w-12 h-12 mx-auto mb-4 border-b-2 rounded-full animate-spin border-primary" />
					<p className="text-gray-600">Cargando dashboard...</p>
				</div>
			</div>
		);
	}

	return (
		<main className="min-h-screen py-8 bg-gray-50">
			<section className="">
				{/* Header */}
				<div className="mb-8">
					<div className="flex items-center justify-between">
						<div>
							<h1 className="text-4xl font-bold text-gray-900">
								¡Hola, {user.username}!
							</h1>
							<p className="mt-2 text-xl text-gray-600">
								Bienvenido a tu dashboard personal
							</p>
						</div>
						<div className="flex items-center space-x-2">
							{user.is_premium && (
								<Badge className="text-white bg-yellow-500">
									<Crown className="w-4 h-4 mr-1" />
									Premium
								</Badge>
							)}
							{user.is_admin && (
								<Badge variant="secondary">Administrador</Badge>
							)}
						</div>
					</div>
				</div>
			</section>
		</main>
	);
}
