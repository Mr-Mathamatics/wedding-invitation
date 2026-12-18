import clothImage from "../assest/clothImage.jpeg";
import envelopeImage from "../assest/envelope.png";
import pin from "../assest/pin.png";
import { motion } from "motion/react-sync";

const EnvelopeScreen = () => {
    return (
        <div className="envelope-screen" style={{ backgroundImage: `url(${clothImage})` }}>
            <div className="envelope-image-container">
                <div className="envelope-overlay">
                    <motion.div
                        // Starting state (before scrolling into view)
                        initial={{ y: 250 }}
                        // Target state (when it enters the screen)
                        whileInView={{ y: 0 }}
                        // Controls when it triggers
                        viewport={{
                            amount: 0.3     // Triggers when 30% of the element is visible
                        }}
                        transition={{ duration: 0.7, ease: "easeOut" }}
                        className="envelop-latter-box"
                    >
                        <div className="envelope-content">
                            <img src={pin} alt="Pin" className="envelope-pin" />
                            <h1>Dear family and friends</h1>
                            <p>We have waited for this evening for a long time and we would love to spend it with the people we hold closest. Please join us for a night of music, candlelight and dancing as we promise each other forever.</p>
                            <h3>Ravina & Jayesh</h3>
                        </div>
                    </motion.div>
                </div>
                <img src={envelopeImage} alt="Cloth Background" className="envelope-image" />
            </div>
        </div>
    )
}

export default EnvelopeScreen;