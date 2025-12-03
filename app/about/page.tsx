import { Button } from "../_components/button.component";

export default function Page() {
	

	return (
		<>
				
			<h1>About</h1>
			<p>About page</p>
			<section className="bg-amber-950 p-4 flex flex-col gap-4">
			<Button name={"Hello world"}/>
			<Button name={"Click me"}/>
			<Button name={"SUBMIt!"}/>
			<Button name={"Really long name on this one"}/>
			</section>

			<p>This element should have some space</p>
		</>
	)
}
