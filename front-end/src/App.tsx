import { BrowserRouter, Route, Routes } from "react-router-dom";
import Background from "./components/Background";
import Navbar from "./components/ui/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Container from "./components/ui/Container";
function App() {
	return (
		<BrowserRouter>
			<Navbar />
			<Background />
			<Container>
				<Routes>
					<Route path="/" element={<Home />}></Route>
					<Route path="/about" element={<About />}></Route>
				</Routes>
			</Container>
		</BrowserRouter>
	);
}

export default App;
