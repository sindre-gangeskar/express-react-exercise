import { NavLink } from "react-router-dom";
import { useLocation } from "react-router-dom";
import Container from "./Container";
export default function Navbar() {
	const path = useLocation();
	const locations: { name: string; href: string }[] = [
		{ name: "Home", href: "/" },
		{ name: "About", href: "/about" },
	];

	return (
		<nav id="nav" className="w-full h-16 sticky top-0 left-0 p-5 z-50 backdrop-blur-sm">
			<Container>
				<ul id="navigation-wrapper" className="flex row gap-3 font-bold text-xl">
					{locations.map(location => (
						<li key={location.href}>
							<NavLink className={`${path.pathname === location.href ? "text-blue-300" : "text-white"} transition-all`} to={location.href}>
								{location.name}
							</NavLink>
						</li>
					))}
				</ul>
			</Container>
		</nav>
	);
}
