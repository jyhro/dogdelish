import { useState, useEffect } from "react";
import { ShoppingCart, Search, Filter, Star } from "lucide-react";
import comidaPerro1 from "../assets/images/comida_perro_1.jpg";
import comidaSaludable1 from "../assets/images/comida_saludable_1.png";
import { SERVER_URL } from "../const";
import type { ProductTypes } from "@shared/index";
import { Alert, AlertDescription } from "../components/ui/alert";
import { Input } from "../components/ui/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "../components/ui/select";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import type { ProductCategory } from "shared";

interface ProductsProps {
	addToCart: (product: ProductTypes, quantity?: number) => void;
}

export default function Products({ addToCart }: ProductsProps) {
	const [products, setProducts] = useState<ProductTypes[]>([]);
	const [filteredProducts, setFilteredProducts] = useState<ProductTypes[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");
	const [searchTerm, setSearchTerm] = useState("");
	const [selectedCategory, setSelectedCategory] = useState("all");
	const [sortBy, setSortBy] = useState("name");

	useEffect(() => {
		const fetchProducts = async () => {
			try {
				const response = await fetch(`${SERVER_URL}/api/products`);
				const data = (await response.json()) as ProductTypes[];

				if (response.ok) {
					const productsWithImages = data.map((product) => ({
						...product,
						image_url: product.image_url || getDefaultImage(product.category),
					}));
					setProducts(productsWithImages);
				} else {
					setError("Error al cargar los productos");
				}
			} catch (error) {
				const errorMessage =
					error instanceof Error ? error.message : String(error);
				setError(`Error de conexión: ${errorMessage}`);
			} finally {
				setLoading(false);
			}
		};

		fetchProducts();
	}, []);

	useEffect(() => {
		const filterAndSortProducts = () => {
			let filtered = products;

			// Filtrar por búsqueda
			if (searchTerm) {
				filtered = filtered.filter(
					(product) =>
						product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
						product.description
							?.toLowerCase()
							.includes(searchTerm.toLowerCase()),
				);
			}

			// Filtrar por categoría
			if (selectedCategory !== "all") {
				filtered = filtered.filter(
					(product) => product.category === selectedCategory,
				);
			}

			// Ordenar
			filtered.sort((a, b) => {
				switch (sortBy) {
					case "price-low":
						return a.price - b.price;
					case "price-high":
						return b.price - a.price;
					default:
						return a.name.localeCompare(b.name);
				}
			});

			setFilteredProducts(filtered);
		};

		filterAndSortProducts();
	}, [products, searchTerm, selectedCategory, sortBy]);

	const getDefaultImage = (category: ProductCategory) => {
		switch (category) {
			case "food":
				return comidaPerro1;
			case "treats":
				return comidaSaludable1;
			case "supplements":
				return comidaSaludable1;
			default:
				return comidaPerro1;
		}
	};

	const handleAddToCart = (product: ProductTypes) => {
		addToCart(product);
	};

	const getCategoryName = (category: ProductCategory) => {
		const categories = {
			food: "Comida",
			treats: "Premios",
			supplements: "Suplementos",
		};
		return categories[category] || category;
	};

	const getCategoryColor = (category: ProductCategory) => {
		const colors = {
			food: "bg-blue-100 text-blue-800",
			treats: "bg-green-100 text-green-800",
			supplements: "bg-purple-100 text-purple-800",
		};
		return colors[category] || "bg-gray-100 text-gray-800";
	};

	if (loading) {
		return (
			<div className="flex items-center justify-center min-h-screen bg-gray-50">
				<div className="text-center">
					<div className="w-12 h-12 mx-auto mb-4 border-b-2 rounded-full animate-spin border-primary" />
					<p className="text-gray-600">Cargando productos...</p>
				</div>
			</div>
		);
	}

	return (
		<main className="min-h-screen py-8 bg-gray-50">
			<section className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
				{/* Header */}
				<div className="mb-12 text-center">
					<h1 className="mb-4 text-4xl font-bold text-gray-900">
						Nuestros Productos
					</h1>
					<p className="max-w-3xl mx-auto text-xl text-gray-600">
						Descubre nuestra selección premium de alimentos y suplementos para
						tu mascota
					</p>
				</div>

				{error && (
					<Alert variant="destructive" className="mb-6">
						<AlertDescription>{error}</AlertDescription>
					</Alert>
				)}

				{/* Filters */}
				<div className="p-6 mb-8 bg-white rounded-lg shadow-sm">
					<div className="grid grid-cols-1 gap-4 md:grid-cols-3">
						{/* Search */}
						<div className="relative w-full">
							<Search className="absolute w-4 h-4 text-gray-400 transform -translate-y-1/2 left-3 top-1/2" />
							<Input
								placeholder="Buscar productos..."
								value={searchTerm}
								onChange={(e) => setSearchTerm(e.target.value)}
								className="pl-10"
							/>
						</div>

						{/* Category Filter */}
						<Select
							value={selectedCategory}
							onValueChange={setSelectedCategory}
						>
							<SelectTrigger>
								<Filter className="w-4 h-4 mr-2" />
								<SelectValue placeholder="Categoría" />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="all" className="cursor-pointer">
									Todas las categorías
								</SelectItem>
								<SelectItem value="food" className="cursor-pointer">
									Comida
								</SelectItem>
								<SelectItem value="treats" className="cursor-pointer">
									Premios
								</SelectItem>
								<SelectItem value="supplements" className="cursor-pointer">
									Suplementos
								</SelectItem>
							</SelectContent>
						</Select>

						{/* Sort */}
						<Select value={sortBy} onValueChange={setSortBy}>
							<SelectTrigger>
								<SelectValue placeholder="Ordenar por" />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="name" className="cursor-pointer">
									Nombre A-Z
								</SelectItem>
								<SelectItem value="price-low" className="cursor-pointer">
									Precio: Menor a Mayor
								</SelectItem>
								<SelectItem value="price-high" className="cursor-pointer">
									Precio: Mayor a Menor
								</SelectItem>
							</SelectContent>
						</Select>
					</div>
				</div>

				{/* Products Grid */}
				{filteredProducts.length === 0 ? (
					<div className="py-12 text-center">
						<p className="text-lg text-gray-500">No se encontraron productos</p>
					</div>
				) : (
					<div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
						{filteredProducts.map((product) => (
							<Card key={product.id} className="overflow-hidden card-hover">
								<div className="overflow-hidden aspect-square">
									<img
										src={product.image_url}
										alt={product.name}
										className="object-cover w-full h-full transition-transform duration-300 hover:scale-105"
									/>
								</div>
								<CardHeader className="pb-2">
									<div className="flex items-start justify-between">
										<Badge className={getCategoryColor(product.category)}>
											{getCategoryName(product.category)}
										</Badge>
										<div className="flex items-center">
											<Star className="w-4 h-4 text-yellow-400 fill-current" />
											<span className="ml-1 text-sm text-gray-600">4.8</span>
										</div>
									</div>
									<CardTitle className="text-lg line-clamp-2">
										{product.name}
									</CardTitle>
								</CardHeader>
								<CardContent className="pt-0">
									<CardDescription className="mb-4 line-clamp-2">
										{product.description}
									</CardDescription>

									<div className="flex items-center justify-between mb-4">
										<div className="text-2xl font-bold text-primary">
											${product.price}
										</div>
										<div className="text-sm text-gray-500">
											Stock: {product.stock}
										</div>
									</div>

									<Button
										onClick={() => handleAddToCart(product)}
										className="w-full cursor-pointer"
										disabled={product.stock === 0}
									>
										<ShoppingCart className="w-4 h-4 mr-2" />
										{product.stock === 0 ? "Sin Stock" : "Agregar al Carrito"}
									</Button>
								</CardContent>
							</Card>
						))}
					</div>
				)}

				{/* Stats */}
				<div className="p-6 mt-12 bg-white rounded-lg shadow-sm">
					<div className="grid grid-cols-1 gap-6 text-center md:grid-cols-3">
						<div>
							<div className="text-3xl font-bold text-primary">
								{products.length}
							</div>
							<div className="text-gray-600">Productos Disponibles</div>
						</div>
						<div>
							<div className="text-3xl font-bold text-primary">
								{products.filter((p) => p.category === "food").length}
							</div>
							<div className="text-gray-600">Tipos de Comida</div>
						</div>
						<div>
							<div className="text-3xl font-bold text-primary">4.8</div>
							<div className="text-gray-600">Calificación Promedio</div>
						</div>
					</div>
				</div>
			</section>
		</main>
	);
}
