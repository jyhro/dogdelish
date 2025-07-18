import {
	Bot,
	Calendar,
	Heart,
	LogOut,
	Menu,
	Settings,
	ShoppingCart,
	User,
	X,
} from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "../components/ui/dropdown-menu";
import type { UserTypes } from "@shared/types";


interface NavbarProps {
	user: UserTypes | null;
	setUser: (user: UserTypes | null) => void;
	cartItemsCount: number;
}

export default function Navbar({ user, setUser, cartItemsCount }: NavbarProps) {
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const navigate = useNavigate();

	const handleLogout = () => {
		setUser(null);
		localStorage.removeItem("user");
		navigate("/");
	};

	const toggleMenu = () => {
		setIsMenuOpen(!isMenuOpen);
	};

	return (
		<nav className="bg-white shadow sticky top-0 z-50">
			<section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="flex justify-between items-center h-16">
					{/* Logo */}
					<Link to="/" className="flex items-center space-x-2">
						<Heart className="h-8 w-8 text-orange-400" />
						<span className="text-2xl font-bold text-orange-300">
							DogDelish
						</span>
					</Link>

					{/* Desktop Navigation */}
					<div className="hidden md:flex items-center space-x-8">
						<Link
							to="/"
							className="text-gray-700 hover:text-primary transition-colors cursor-pointer"
						>
							Inicio
						</Link>
						<Link
							to="/products"
							className="text-gray-700 hover:text-primary transition-colors cursor-pointer"
						>
							Productos
						</Link>
						<Link
							to="/appointments"
							className="text-gray-700 hover:text-primary transition-colors cursor-pointer"
						>
							Citas
						</Link>
						{user?.is_premium && (
							<Link
								to="/favorites"
								className="text-gray-700 hover:text-primary transition-colors flex items-center space-x-1"
							>
								<Bot className="h-5 w-5" />
								<span>AI Assistant</span>
							</Link>
						)}
					</div>

					{/* Right side buttons */}
					<div className="hidden md:flex items-center space-x-4">
						{/* Cart */}
						<Link to="/cart">
							<Button variant="ghost" size="sm" className="relative cursor-pointer">
								<ShoppingCart className="h-5 w-5" />
								{cartItemsCount > 0 && (
									<Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs">
										{cartItemsCount}
									</Badge>
								)}
							</Button>
						</Link>

						{/* User Menu */}
						{user ? (
							<DropdownMenu>
								<DropdownMenuTrigger asChild>
									<Button
										variant="ghost"
										size="sm"
										className="flex items-center space-x-2 cursor-pointer"
									>
										<User className="h-5 w-5" />
										<span>{user.username}</span>
										{user.is_premium && (
											<Badge variant="secondary" className="text-xs">
												Premium
											</Badge>
										)}
									</Button>
								</DropdownMenuTrigger>
								<DropdownMenuContent align="end">
									<DropdownMenuItem onClick={() => navigate("/dashboard")}>
										<Settings className="mr-2 h-4 w-4" />
										<span>Dashboard</span>
									</DropdownMenuItem>
									<DropdownMenuItem onClick={() => navigate("/citas")}>
										<Calendar className="mr-2 h-4 w-4" />
										<span>Mis Citas</span>
									</DropdownMenuItem>
									{user.is_premium && (
										<DropdownMenuItem onClick={() => navigate("/ai-assistant")}>
											<Bot className="mr-2 h-4 w-4" />
											<span>AI Assistant</span>
										</DropdownMenuItem>
									)}
									{user.is_admin && (
										<DropdownMenuItem onClick={() => navigate("/admin")}>
											<Settings className="mr-2 h-4 w-4" />
											<span>Admin Panel</span>
										</DropdownMenuItem>
									)}
									<DropdownMenuItem onClick={handleLogout}>
										<LogOut className="mr-2 h-4 w-4" />
										Cerrar Sesión
									</DropdownMenuItem>
								</DropdownMenuContent>
							</DropdownMenu>
						) : (
							<div className="flex items-center space-x-2">
								<Link to="/login">
									<Button variant="ghost" size="sm" className="cursor-pointer">
										Iniciar Sesión
									</Button>
								</Link>

								<Link to="/register">
									<Button size="sm" className="cursor-pointer">Registrarse</Button>
								</Link>
							</div>
						)}
					</div>

					{/* Mobile Menu Button */}
					<div className="md:hidden">
						<Button variant="ghost" size="sm" onClick={toggleMenu}>
							{isMenuOpen ? (
								<X className="h-6 w-6" />
							) : (
								<Menu className="h-6 w-6" />
							)}
						</Button>
					</div>
				</div>

				{/* Mobile Navigation */}
				{isMenuOpen && (
					<section className="md:hidden">
						<div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
							<Link
								to="/"
								className="block px-3 py-2 text-gray-700 hover:text-primary cursor-pointer"
								onClick={() => setIsMenuOpen(false)}
							>
								Inicio
							</Link>
							<Link
								to="/products"
								className="block px-3 py-2 text-gray-700 hover:text-primary cursor-pointer"
								onClick={() => setIsMenuOpen(false)}
							>
								Productos
							</Link>
							<Link
								to="/appointments"
								className="block px-3 py-2 text-gray-700 hover:text-primary cursor-pointer"
								onClick={() => setIsMenuOpen(false)}
							>
								Citas
							</Link>
							{user?.is_premium && (
								<Link
									to="/ai-assistant"
									className="block px-3 py-2 text-gray-700 hover:text-primary cursor-pointer"
									onClick={() => setIsMenuOpen(false)}
								>
									AI Assistant
								</Link>
							)}
							<Link
								to="/cart"
								className="block px-3 py-2 text-gray-700 hover:text-primary cursor-pointer"
								onClick={() => setIsMenuOpen(false)}
							>
								Carrito ({cartItemsCount})
							</Link>

							{user ? (
								<section className="border-t pt-2">
									<div className="px-3 py-2 text-sm text-gray-500">
										Hola, {user.username}
										{user.is_premium && (
											<Badge variant="secondary" className="ml-2 text-xs">
												Premium
											</Badge>
										)}
									</div>
									<Link
										to="/dashboard"
										className="block px-3 py-2 text-gray-700 hover:text-primary cursor-pointer"
										onClick={() => setIsMenuOpen(false)}
									>
										Dashboard
									</Link>
									{user.is_admin && (
										<Link
											to="/admin"
											className="block px-3 py-2 text-gray-700 hover:text-primary cursor-pointer"
											onClick={() => setIsMenuOpen(false)}
										>
											Admin Panel
										</Link>
									)}
									<button
                    type="button"
										onClick={() => {
											handleLogout();
											setIsMenuOpen(false);
										}}
                    className="block w-full text-left px-3 py-2 text-gray-700 hover:text-primary cursor-pointer"
									>
										Cerrar Sesión
									</button>
								</section>
							) : (
								<section className="border-t pt-2 space-y-1">
                  <Link
                    to="/login"
                    className="block px-3 py-2 text-gray-700 hover:text-primary cursor-pointer"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Iniciar Sesión
                  </Link>
                  <Link
                    to="/register"
                    className="block px-3 py-2 text-gray-700 hover:text-primary cursor-pointer"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Registrarse
                  </Link>
                </section>
							)}
						</div>
					</section>
				)}
			</section>
		</nav>
	);
}
