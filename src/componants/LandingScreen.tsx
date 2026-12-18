import { useEffect, useRef, useState } from "react";
import Entry from "../assest/EntryScreenVideo.mp4";
import clothImage from "../assest/clothImage.jpeg";
import { motion } from "motion/react-sync";

const LandingScreen = ({ isOpen, setIsOpen }: { isOpen: boolean; setIsOpen: (open: boolean) => void }) => {
    const videoRef = useRef<HTMLVideoElement>(null);

    const [videoHeight, setVideoHeight] = useState(150);

    const handlePlay = () => {
        if (videoRef.current) {
            videoRef.current.play();
            setIsOpen(true);
        }
    };

    useEffect(() => {
        const videoElement = videoRef.current;

        const resizeObserver = new ResizeObserver((entries) => {
            for (const entry of entries) {
                // Get the new dimensions
                const { width, height } = entry.contentRect;
                console.log(`New size: ${width}px x ${height}px`);
                setVideoHeight(height);
            }
        });

        // 2. Start observing the element
        if (videoElement) {
            resizeObserver.observe(videoElement);
        }
    }, []);

    return (
        <div className="landing-entry" style={{ height: !isOpen ? "100vh" : "auto" }}>
            <video playsInline muted ref={videoRef}>
                <source src={Entry} type="video/mp4" />
            </video>
            <div className="landing-overlay" style={{ height: !isOpen ? "100vh" : "100%" }}>
                <motion.div
                    initial={{ opacity: 1, y: 0 }}
                    animate={{
                        opacity: isOpen ? 0 : 1,
                        y: isOpen ? -30 : 0,
                    }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    className="landing-overlay-top"
                >
                    <p>An invitaion is hiding under the glitter</p>
                    <p className="landing-couple-name">R <span>&</span> J</p>
                </motion.div>
                {/* <div className="landing-overlay-top">
                    <p>An invitaion is hiding under the glitter</p>
                    <p className="landing-couple-name">R <span>&</span> J</p>
                </div> */}

                <motion.div
                    initial={{ opacity: 1, y: 0 }}
                    animate={{
                        opacity: isOpen ? 0 : 1,
                        y: isOpen ? 30 : 0,
                    }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    className="landing-overlay-bottom"
                >
                    <h1>Touch the glitter</h1>
                    <p>and watch it fall away</p>
                </motion.div>
            </div>
            {isOpen && <div className="home-screen-details" style={{ height: !isOpen ? "100vh" : "100%" }}>
                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{
                        opacity: isOpen ? 1 : 0,
                        y: isOpen ? 0 : 30,
                    }}
                    transition={{ duration: 0.45, ease: "easeOut", delay: 2 }}
                >
                    Together with their families
                </motion.p>
                <div className="couple-name">
                    <motion.h1
                        initial={{ clipPath: "inset(0 100% 0 0)" }}
                        animate={{ clipPath: "inset(0 0% 0 0)" }}
                        transition={{ duration: 1, ease: "easeInOut", delay: 2.2 }}
                    >
                        Ravina
                    </motion.h1>
                    <motion.small
                        initial={{ clipPath: "inset(0 100% 0 0)" }}
                        animate={{ clipPath: "inset(0 0% 0 0)" }}
                        transition={{ duration: .5, ease: "easeInOut", delay: 3.3 }}
                    >
                        &
                    </motion.small>
                    <motion.h1
                        initial={{ clipPath: "inset(0 100% 0 0)" }}
                        animate={{ clipPath: "inset(0 0% 0 0)" }}
                        transition={{ duration: 1, ease: "easeInOut", delay: 3.8 }}
                    >
                        Jayesh
                    </motion.h1>
                </div>
                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{
                        opacity: isOpen ? 1 : 0,
                        y: isOpen ? 0 : 30,
                    }}
                    transition={{ duration: 0.45, ease: "easeOut", delay: 4.8 }}
                >
                    Invite you to celebrate their wedding
                </motion.p>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{
                        opacity: isOpen ? 1 : 0,
                    }}
                    transition={{ duration: 0.45, ease: "easeOut", delay: 5.2 }}
                    className="landing-date"
                >
                    04 12 2027
                </motion.p>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{
                        opacity: isOpen ? 1 : 0,
                    }}
                    transition={{ duration: 0.45, ease: "easeOut", delay: 5.2 }}
                >
                    Location
                </motion.p>
            </div>}
            {!isOpen && (
                <button onClick={handlePlay}>
                    Play Video
                </button>
            )}
            {(!(videoHeight < 782) && !isOpen) && (
                <div className="landing-bg" style={{
                    height: `calc(100vh - ${videoHeight - 1.29}px)`,
                    backgroundImage: `url(${clothImage})`
            }}></div>
            )}
        </div >
    );
};

export default LandingScreen;