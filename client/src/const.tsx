export const MOBILE_BREAKPOINT = 768;

export const SERVER_URL =
	import.meta.env.VITE_SERVER_URL || "http://localhost:3000";

export const pricing: Record<number, number> = {
	0: 50, // Domingo
	1: 50, // Lunes
	2: 50, // Martes
	3: 50, // Miércoles
	4: 50, // Jueves
	5: 60, // Viernes
	6: 80, // Sábado
};

export const dayNames: Record<number, string> = {
	0: "Domingo",
	1: "Lunes",
	2: "Martes",
	3: "Miércoles",
	4: "Jueves",
	5: "Viernes",
	6: "Sábado",
};

export const testimonials: Array<{
	name: string;
	rating: number;
	comment: string;
}> = [
	{
		name: "María González",
		rating: 5,
		comment:
			"El mejor lugar para la alimentación de mi Golden Retriever. El asistente AI me ayudó a encontrar la dieta perfecta.",
	},
	{
		name: "Carlos Rodríguez",
		rating: 5,
		comment:
			"Excelente servicio y productos de calidad. Mi perro está más saludable que nunca.",
	},
	{
		name: "Ana Martínez",
		rating: 5,
		comment:
			"La atención personalizada y los precios justos hacen de este lugar mi primera opción.",
	},
];

export const pricingPlans: Array<{
	name: string;
	price: string;
	description: string;
	features: string[];
	buttonText: string;
	popular: boolean;
}> = [
	{
		name: "Básico",
		price: "Gratis",
		description: "Perfecto para comenzar",
		features: [
			"Acceso a productos básicos",
			"Reserva de citas estándar",
			"Soporte por email",
			"Catálogo completo",
		],
		buttonText: "Comenzar Gratis",
		popular: false,
	},
	{
		name: "Premium",
		price: "$29.99/mes",
		description: "Para dueños dedicados",
		features: [
			"Todo lo del plan Básico",
			"Asistente AI personalizado",
			"Recomendaciones nutricionales",
			"Descuentos exclusivos (15%)",
			"Soporte prioritario",
			"Consultas ilimitadas con AI",
		],
		buttonText: "Hacerse Premium",
		popular: true,
	},
	{
		name: "VIP",
		price: "$59.99/mes",
		description: "Experiencia completa",
		features: [
			"Todo lo del plan Premium",
			"Entrega gratuita",
			"Consultas veterinarias",
			"Plan nutricional personalizado",
			"Acceso a productos exclusivos",
			"Soporte 24/7",
		],
		buttonText: "Contactar Ventas",
		popular: false,
	},
];

export const serviceTypes: {
	value: string;
	label: string;
	description: string;
}[] = [
	{
		value: "consultation",
		label: "Consulta Nutricional",
		description: "Evaluación completa de la dieta de tu mascota",
	},
	{
		value: "grooming",
		label: "Aseo y Alimentación",
		description: "Servicio completo de aseo con comida premium",
	},
	{
		value: "feeding",
		label: "Plan de Alimentación",
		description: "Diseño de plan nutricional personalizado",
	},
];

export const timeSlots = [
	"09:00",
	"10:00",
	"11:00",
	"12:00",
	"14:00",
	"15:00",
	"16:00",
	"17:00",
];
