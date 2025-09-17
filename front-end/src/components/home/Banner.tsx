import Button from "../ui/Button";

export default function Banner() {
	return (
		<section className="w-screen h-64 mt-5">
			<div id="banner" className="bg-slate-800 text-xl w-full h-full h-min-64 p-3 mx-auto overflow-hidden flex flex-col rounded-md justify-between ">
				<article className="my-5">
					<p className="title text-3xl font-extrabold">Welcome</p>
					<p id="description">
						Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsum, consectetur corporis labore deserunt illum in perferendis autem, veniam natus dolore dolorem doloribus, fugiat sapiente animi?
					</p>
				</article>
				<div id="button-actions" className="p-3 gap-3 flex row w-fit">
					<Button color="primary">Read More</Button>
					<Button color="danger">Contact</Button>
				</div>
			</div>
		</section>
	);
}
