import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { QueryClient } from "@tanstack/react-query";
import "./index.css";

import { QueryClientProvider } from "@tanstack/react-query";
import App from "./App";

const client = new QueryClient();
createRoot(document.getElementById("root")!).render(
	<StrictMode>
			<QueryClientProvider client={client}>
				<App />
			</QueryClientProvider>
	</StrictMode>
);
