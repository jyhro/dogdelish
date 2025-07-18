import { useState, useEffect, type JSX } from "react";
import { Link } from "react-router-dom";

import { Button } from "../components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "../components/ui/card";
import { Badge } from "../components/ui/badge";

import {
	Heart,
	Star,
	Calendar,
	ShoppingCart,
	Bot,
	Check,
	ArrowRight,
	Phone,
	Mail,
	MapPin,
} from "lucide-react";

import perroComiendo from "../assets/images/laika-dog-eat.png";
import { dayNames, pricing, pricingPlans, testimonials } from "../const";

export default function Home() {
	const [currentDay] = useState<number>(new Date().getDay());
	const [appointmentPrice, setAppointmentPrice] = useState<number>(50);

	useEffect(() => {
		setAppointmentPrice(pricing[currentDay]);
	}, [currentDay]);

	const features: Array<{
		icon: JSX.Element;
		title: string;
		description: string;
	}> = [
		{
			icon: <Heart className="w-8 h-8 text-primary" />,
			title: "Comida Premium",
			description:
				"Ingredientes naturales y nutritivos seleccionados especialmente para tu mascota",
		},
		{
			icon: <Calendar className="w-8 h-8 text-primary" />,
			title: "Citas Personalizadas",
			description:
				"Consultas nutricionales y servicios de alimentación con precios dinámicos",
		},
		{
			icon: <Bot className="w-8 h-8 text-primary" />,
			title: "Asistente AI Premium",
			description:
				"Recomendaciones personalizadas basadas en el historial de tu mascota",
		},
	];

	return (
		<main className="min-h-screen">
			{/* Hero Section */}
			<section
				className="hero-gradient text-white py-20 paw-pattern min-h-[92vh] flex items-center justify-center"
				style={{
					backgroundImage: `
        repeating-linear-gradient(
          135deg,
          rgba(255,255,255,0.04) 0 40px,
          transparent 40px 80px
        ),
        url("data:image/svg+xml,%3Csvg%20height%3D%2232%22%20width%3D%2232%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2048.839%2048.839%22%20xml%3Aspace%3D%22preserve%22%20fill%3D%22%23FFEDD4%22%3E%3Cg%20stroke-width%3D%220%22%2F%3E%3Cg%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3Cpath%20style%3D%22fill%3A%23FFEDD4%3Bopacity%3A0.25%22%20d%3D%22M39.041%2036.843c2.054%203.234%203.022%204.951%203.022%206.742%200%203.537-2.627%205.252-6.166%205.252-1.56%200-2.567-.002-5.112-1.326%200%200-1.649-1.509-5.508-1.354-3.895-.154-5.545%201.373-5.545%201.373-2.545%201.323-3.516%201.309-5.074%201.309-3.539%200-6.168-1.713-6.168-5.252%200-1.791.971-3.506%203.024-6.742%200%200%203.881-6.445%207.244-9.477%202.43-2.188%205.973-2.18%205.973-2.18h1.093v-.001s3.698-.009%205.976%202.181c3.259%203.142%207.241%209.476%207.241%209.475m-22.41-15.965c3.7%200%206.699-4.674%206.699-10.439S20.331%200%2016.631%200%209.932%204.674%209.932%2010.439s2.999%2010.439%206.699%2010.439m-6.42%2010.11c2.727-1.259%203.349-5.723%201.388-9.971s-5.761-6.672-8.488-5.414-3.348%205.723-1.388%209.971c1.961%204.248%205.761%206.671%208.488%205.414m21.995-10.11c3.7%200%206.7-4.674%206.7-10.439S35.906%200%2032.206%200s-6.699%204.674-6.699%2010.439%202.999%2010.439%206.699%2010.439m13.521-5.276c-2.728-1.259-6.527%201.165-8.488%205.414s-1.339%208.713%201.389%209.972c2.728%201.258%206.527-1.166%208.488-5.414s1.339-8.713-1.389-9.972%22%2F%3E%3C%2Fsvg%3E"),
        url("data:image/svg+xml,%3Csvg%20height%3D%2232%22%20width%3D%2232%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2048.839%2048.839%22%20xml%3Aspace%3D%22preserve%22%20fill%3D%22%23FFD6A5%22%3E%3Cg%20stroke-width%3D%220%22%2F%3E%3Cg%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3Cpath%20style%3D%22fill%3A%23FFD6A5%3Bopacity%3A0.18%22%20d%3D%22M39.041%2036.843c2.054%203.234%203.022%204.951%203.022%206.742%200%203.537-2.627%205.252-6.166%205.252-1.56%200-2.567-.002-5.112-1.326%200%200-1.649-1.509-5.508-1.354-3.895-.154-5.545%201.373-5.545%201.373-2.545%201.323-3.516%201.309-5.074%201.309-3.539%200-6.168-1.713-6.168-5.252%200-1.791.971-3.506%203.024-6.742%200%200%203.881-6.445%207.244-9.477%202.43-2.188%205.973-2.18%205.973-2.18h1.093v-.001s3.698-.009%205.976%202.181c3.259%203.142%207.241%209.476%207.241%209.475m-22.41-15.965c3.7%200%206.699-4.674%206.699-10.439S20.331%200%2016.631%200%209.932%204.674%209.932%2010.439s2.999%2010.439%206.699%2010.439m-6.42%2010.11c2.727-1.259%203.349-5.723%201.388-9.971s-5.761-6.672-8.488-5.414-3.348%205.723-1.388%209.971c1.961%204.248%205.761%206.671%208.488%205.414m21.995-10.11c3.7%200%206.7-4.674%206.7-10.439S35.906%200%2032.206%200s-6.699%204.674-6.699%2010.439%202.999%2010.439%206.699%2010.439m13.521-5.276c-2.728-1.259-6.527%201.165-8.488%205.414s-1.339%208.713%201.389%209.972c2.728%201.258%206.527-1.166%208.488-5.414s1.339-8.713-1.389-9.972%22%2F%3E%3C%2Fsvg%3E")
          `,
					backgroundRepeat: "repeat, repeat, repeat",
					backgroundPosition: "0 0, 80px 80px, 160px 40px",
					backgroundSize: "160px 160px, 160px 160px, 160px 160px",
				}}
			>
				<section className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
					<article className="flex flex-wrap items-center justify-between gap-12 lg:flex-nowrap">
						<div>
							<h1 className="mb-6 text-5xl font-bold leading-tight text-primary lg:text-6xl">
								Alimentación Premium para tu
								<span className="block text-orange-400">Mejor Amigo</span>
							</h1>
							<p className="mb-8 text-xl text-orange-900">
								Descubre la mejor comida para perros con ingredientes naturales,
								consultas personalizadas y nuestro revolucionario asistente AI.
							</p>
							<div className="flex flex-col gap-4 sm:flex-row">
								<Link to="/products">
									<Button
										size="lg"
										className="text-white bg-orange-500 cursor-pointer hover:bg-orange-600"
									>
										<ShoppingCart className="w-5 h-5 mr-2" />
										Ver Productos
									</Button>
								</Link>
								<Link to="/appointments">
									<Button
										size="lg"
										variant="outline"
										className="text-orange-400 border-orange-400 cursor-pointer hover:bg-orange-100 hover:text-orange-700"
									>
										<Calendar className="w-5 h-5 mr-2" />
										Reservar Cita
									</Button>
								</Link>
							</div>
						</div>
						<div className="relative">
							<img
								src={perroComiendo}
								alt="Perro feliz comiendo"
								className="rounded-lg shadow-2xl floating-animation"
							/>
							<section className="absolute flex flex-col p-4 text-orange-600 bg-white rounded-lg shadow-lg -bottom-6 -left-6">
								<p className="text-sm font-semibold">Precio de Cita Hoy</p>
								<p className="text-2xl font-bold">${appointmentPrice}</p>
								<time className="text-xs text-gray-500">
									{dayNames[currentDay]}
								</time>
							</section>
						</div>
					</article>
				</section>
			</section>

			{/* Features Section */}
			<section className="py-20 bg-white">
				<article className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
					<div className="mb-16 text-center">
						<h2 className="mb-4 text-4xl font-bold text-gray-900">
							¿Por qué elegir DogDelish?
						</h2>
						<p className="max-w-3xl mx-auto text-xl text-gray-600">
							Ofrecemos una experiencia completa de alimentación para tu mascota
							con tecnología avanzada y cuidado personalizado.
						</p>
					</div>

					<div className="grid grid-cols-1 gap-8 md:grid-cols-3">
						{features.map((feature) => (
							<Card key={feature.title} className="text-center card-hover">
								<CardHeader>
									<span className="flex justify-center mb-4">
										{feature.icon}
									</span>
									<CardTitle className="text-xl">{feature.title}</CardTitle>
									<CardDescription className="text-base">
										{feature.description}
									</CardDescription>
								</CardHeader>
							</Card>
						))}
					</div>
				</article>
			</section>

			{/* Pricing Section */}
			<section className="py-20">
				<article className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
					<div className="mb-16 text-center">
						<h2 className="mb-4 text-4xl font-bold text-gray-900">
							Planes y Precios
						</h2>
						<p className="max-w-3xl mx-auto text-xl text-gray-600">
							Elige el plan perfecto para ti y tu mascota. Todos incluyen acceso
							a nuestros productos premium.
						</p>
					</div>

					<div className="grid grid-cols-1 gap-8 md:grid-cols-3">
						{pricingPlans.map((plan) => (
							<Card
								key={plan.name}
								className={`relative card-hover ${plan.popular ? "border-primary border-2" : ""}`}
							>
								{plan.popular && (
									<Badge className="absolute transform -translate-x-1/2 -top-3 left-1/2 bg-primary">
										Más Popular
									</Badge>
								)}
								<CardHeader className="text-center">
									<CardTitle className="text-2xl">{plan.name}</CardTitle>
									<div className="text-3xl font-bold text-primary">
										{plan.price}
									</div>
									<CardDescription>{plan.description}</CardDescription>
								</CardHeader>
								<CardContent>
									<ul className="mb-6 space-y-3">
										{plan.features.map((feature) => (
											<li key={feature} className="flex items-center">
												<Check className="w-5 h-5 mr-3 text-green-500" />
												<span className="text-sm">{feature}</span>
											</li>
										))}
									</ul>
									<Button
										className="w-full cursor-pointer"
										variant={plan.popular ? "default" : "outline"}
									>
										{plan.buttonText}
									</Button>
								</CardContent>
							</Card>
						))}
					</div>

					<div className="p-8 mt-16 rounded-lg bg-orange-50">
						<h3 className="mb-6 text-2xl font-bold text-center">
							Precios de Citas por Día
						</h3>
						<div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-7">
							{Object.entries(dayNames).map(([day, name]) => (
								<Card
									key={day}
									className={`text-center p-4 rounded-lg ${
										Number.parseInt(day) === currentDay
											? "bg-primary text-white"
											: "bg-white"
									}`}
								>
									<CardHeader>
										<CardTitle className="text-sm font-semibold">
											{name}
										</CardTitle>
										<CardDescription
											className={`text-lg font-bold ${Number.parseInt(day) === currentDay ? "text-white" : "text-primary"}`}
										>
											${pricing[Number(day)]}
										</CardDescription>
									</CardHeader>
								</Card>
							))}
						</div>
						<p className="mt-4 text-center text-gray-600">
							Los precios varían según el día de la semana. ¡Reserva hoy y
							ahorra!
						</p>
					</div>
				</article>
			</section>

			{/* Testimonials Section */}
			<section className="py-20 bg-white">
				<article className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
					<div className="mb-16 text-center">
						<h2 className="mb-4 text-4xl font-bold text-gray-900">
							Lo que dicen nuestros clientes
						</h2>
					</div>

					<div className="grid grid-cols-1 gap-8 md:grid-cols-3">
						{testimonials.map((testimonial) => (
							<Card key={testimonial.name} className="card-hover">
								<CardHeader>
									<span className="flex items-center mb-2 space-x-1">
										{[...Array(testimonial.rating)].map((_, i) => (
											<Star
												key={`${testimonial.name}-star-${i}`}
												className="w-5 h-5 text-yellow-400 fill-current"
											/>
										))}
									</span>
									<CardTitle className="text-lg">{testimonial.name}</CardTitle>
									<CardDescription className="text-sm text-gray-600">
										<cite>"{testimonial.comment}"</cite>
									</CardDescription>
								</CardHeader>
							</Card>
						))}
					</div>
				</article>
			</section>

			{/* CTA Section */}
			<section className="py-20 text-white bg-primary">
				<article className="px-4 mx-auto text-center max-w-7xl sm:px-6 lg:px-8">
					<h2 className="mb-6 text-4xl font-bold">
						¿Listo para darle lo mejor a tu mascota?
					</h2>
					<p className="max-w-2xl mx-auto mb-8 text-xl text-orange-100">
						Únete a miles de dueños satisfechos que han transformado la
						alimentación de sus mascotas con DogDelish. Regístrate hoy y
						disfruta de una experiencia única.
					</p>

					<nav className="flex flex-col justify-center gap-4 sm:flex-row">
						<Link to="/registro">
							<Button
								size="lg"
								className="bg-white cursor-pointer text-primary hover:bg-orange-50"
							>
								Comenzar Ahora
								<ArrowRight className="w-5 h-5 ml-2" />
							</Button>
						</Link>
						<Link to="/productos">
							<Button
								size="lg"
								variant="outline"
								className="text-white bg-transparent border-white cursor-pointer hover:bg-white hover:text-primary"
							>
								Ver Catálogo
							</Button>
						</Link>
					</nav>
				</article>
			</section>

			{/* Contact Section */}
			<section className="py-16 text-white bg-gray-900">
				<section className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
					<article className="grid grid-cols-1 gap-8 md:grid-cols-3">
						<div className="text-center">
							<Phone className="w-8 h-8 mx-auto mb-4 text-primary" />
							<h3 className="mb-2 text-lg font-semibold">Teléfono</h3>
							<p className="text-gray-300">+1 (555) 123-4567</p>
						</div>
						<div className="text-center">
							<Mail className="w-8 h-8 mx-auto mb-4 text-primary" />
							<h3 className="mb-2 text-lg font-semibold">Email</h3>
							<p className="text-gray-300">info@dogdelish.com</p>
						</div>
						<div className="text-center">
							<MapPin className="w-8 h-8 mx-auto mb-4 text-primary" />
							<h3 className="mb-2 text-lg font-semibold">Ubicación</h3>
							<p className="text-gray-300">123 Pet Street, Ciudad</p>
						</div>
					</article>
				</section>
			</section>
		</main>
	);
}
