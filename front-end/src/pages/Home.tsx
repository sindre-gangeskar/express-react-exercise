/* import Button from "../components/ui/Button"; */
import Banner from "../components/home/Banner";
import GridBackground from "../components/ui/GridBackground";
/* import Stack from "../components/ui/Stack";
import { useState } from "react"; */
export default function Home() {
/* 	const [loading, setLoading] = useState<Record<string, boolean>>({ primary: false, secondary: false, danger: false, success: false });
	const toggleStates = (key: string) => {
		setLoading(prev => ({ ...prev, [key]: !prev[key] }));
	}; */

	return (
    <>
      <div className="wrapper w-full position-absolute flex translate-middle justify-content-center h-full">
        <GridBackground/>
        <Banner />
        
      </div>
{/* 			<Stack className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
				<Button
					loading={loading["primary"]}
					onClick={() => {
						toggleStates("primary");
					}}
					color="primary">
					Primary
				</Button>
				<Button
					loading={loading["secondary"]}
					onClick={() => {
						toggleStates("secondary");
					}}
					color="secondary">
					Secondary
				</Button>
				<Button
					loading={loading["danger"]}
					onClick={() => {
						toggleStates("danger");
					}}
					color="danger">
					Danger
				</Button>
				<Button
					loading={loading["success"]}
					onClick={() => {
						toggleStates("success");
					}}
					color="success">
					Success
				</Button>
			</Stack> */}
		</>
	);
}
