export default function Container({ children }: { children: React.ReactNode }) {
	return <div id="container" className="mx-auto max-w-4xl flex col w-auto m-0">{children}</div>;
}
