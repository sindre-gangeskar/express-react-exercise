export default function Stack({ children, direction = "column", className }: { children: React.ReactNode; direction?: "row" | "column"; className?: string }) {
	return <div className={`flex ${direction === "row" ? "flex-row" : "flex-col"} gap-2 ${className}`}>{children}</div>;
}
