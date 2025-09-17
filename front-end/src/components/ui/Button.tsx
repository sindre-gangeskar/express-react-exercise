import type { ButtonProps } from "../../lib/definitions";
import { CgSpinner } from "react-icons/cg";
import { applyColor } from "../../lib/utils";

export default function Button({ children, id, onClick, loading = false, color = "primary", disabled = false, type = "button" }: ButtonProps) {
	const loader = <CgSpinner className="animate-spin mx-auto text-2xl" />;
	return (
		<button type={type} onClick={onClick} disabled={disabled} id={id} className={`${applyColor(color)} btn`}>
			{loading ? loader : children}
		</button>
	);
}
