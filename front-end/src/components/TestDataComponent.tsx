import { useQuery } from "@tanstack/react-query";
import { getTestData } from "../lib/api";
export default function TestDataComponent() {
	const { data, isLoading, error } = useQuery({ queryKey: ["test-data"], queryFn: getTestData });

	if (isLoading) return <p>Loading data...</p>;
	if (error) return <p>An error has occureed</p>;
	return <p>{data?.message}</p>;
}
