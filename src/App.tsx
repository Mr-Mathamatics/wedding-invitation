import { useEffect, useState } from "react";
import EnvelopeScreen from "./componants/EnvelopeScreen"
import LandingScreen from "./componants/LandingScreen"

function App() {

	const [isOpen, setIsOpen] = useState(false);

	useEffect(() => {
		document.body.style.overflow = "hidden"; // Disable scrolling
		const timeoutId = setTimeout(() => {
			if (isOpen) {
				document.body.style.overflow = "auto"; // Enable scrolling
			}
		}, 6500);
		return () => {
			clearTimeout(timeoutId);
		}
	}, [isOpen]);

	return (
		<>
			<LandingScreen isOpen={isOpen} setIsOpen={setIsOpen} />
			{isOpen && (
				<EnvelopeScreen />
			)}
		</>
	)
}

export default App
