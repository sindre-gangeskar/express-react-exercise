export default function GridBackground() {
	return (
		<div
			h-screen
			className="fixed h-screen w-screen mt-5 -translate-x-1/2 left-1/2 -z-50
  bg-[linear-gradient(to_right,#94a3b8_1px,transparent_1px),linear-gradient(to_bottom,#94a3b8_1px,transparent_1px)]
  mask-radial-at-top
  mask-radial-from-white
  mask-radial-to-125
  mask-circle
  bg-[size:40px_40px] 
  "
			id="grid"></div>
	);
}
