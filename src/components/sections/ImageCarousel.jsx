import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import carouselimage1 from '/src/assets/images/carouselimage1.png';
import carouselimage2 from '/src/assets/images/carouselimage2.png';
import carouselimage3 from '/src/assets/images/carouselimage3.png';
import carouselimage4 from '/src/assets/images/carouselimage4.png';
import carouselimage5 from '/src/assets/images/carouselimage5.png';
import carouselimage6 from '/src/assets/images/carouselimage6.png';
import carouselimage7 from '/src/assets/images/carouselimage7.png';

export default function ImageCarousel() {
    const slides = [
        { image: carouselimage1, title: "Modern Luxury Homes", text: "Discover the finest properties in the region.", position: "top-right" },
        { image: carouselimage2, title: "Inspired Living Spaces", text: "Where design meets comfort and functionality.", position: "bottom-left" },
        { image: carouselimage3, title: "Exceptional Real Estate Service", text: "Guiding you every step of the way.", position: "top-left" },
        { image: carouselimage4, title: "Elegant Living Experience", text: "Crafted for comfort and sophistication.", position: "bottom-right" },
        { image: carouselimage5, title: "Trusted Realty Expertise", text: "Your property, our priority.", position: "top-right" },
        { image: carouselimage6, title: "Experience Matters", text: "Delivering results through dedication.", position: "bottom-left" },
        { image: carouselimage7, title: "Your Dream Home Awaits", text: "Let’s make it a reality together.", position: "top-left" },
    ];

    const [current, setCurrent] = useState(0);
    const [direction, setDirection] = useState(0);

    const nextSlide = () => {
        setDirection(1);
        setCurrent((prev) => (prev + 1) % slides.length);
    };

    const prevSlide = () => {
        setDirection(-1);
        setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
    };

    // Optional: auto-play every 6 seconds
    useEffect(() => {
        const timer = setInterval(() => nextSlide(), 6000);
        return () => clearInterval(timer);
    }, []);

    const textPositionClasses = {
        "top-right": "top-10 right-10 text-right",
        "bottom-left": "bottom-10 left-10 text-left",
        "top-left": "top-10 left-10 text-left",
        "bottom-right": "bottom-10 right-10 text-right",
    };

    return (
        <section className="relative w-full h-[650px] overflow-hidden select-none">
            <AnimatePresence mode="wait" initial={false} custom={direction}>
                <motion.div
                    key={current}
                    className="absolute inset-0 w-full h-full bg-cover bg-center"
                    style={{ backgroundImage: `url(${slides[current].image})` }}
                    custom={direction}
                    initial={{ x: direction > 0 ? 100 : -100, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: direction > 0 ? -100 : 100, opacity: 0 }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.6}
                    onDragEnd={(e, { offset, velocity }) => {
                        const swipePower = Math.abs(offset.x) * velocity.x;
                        if (swipePower < -1000) {
                            nextSlide();
                        } else if (swipePower > 1000) {
                            prevSlide();
                        }
                    }}
                >
                    <div className="absolute inset-0 bg-black/40" />

                    <motion.div
                        className={`absolute max-w-lg ${textPositionClasses[slides[current].position]} text-white`}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                    >
                        <h2 className="text-3xl md:text-5xl font-thin font-display mb-2">
                            {slides[current].title}
                        </h2>
                        <p className="text-sm md:text-lg text-gray-200 font-info font-light">
                            {slides[current].text}
                        </p>
                    </motion.div>
                </motion.div>
            </AnimatePresence>

            {/* Navigation buttons */}
            <button
                onClick={prevSlide}
                className="absolute left-5 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/70 text-white p-3 rounded-full transition"
            >
                <ChevronLeft className="w-6 h-6" />
            </button>
            <button
                onClick={nextSlide}
                className="absolute right-5 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/70 text-white p-3 rounded-full transition"
            >
                <ChevronRight className="w-6 h-6" />
            </button>

            {/* Indicators */}
            <div className="absolute bottom-6 w-full flex justify-center gap-3">
                {slides.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setCurrent(i)}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${i === current ? "bg-white scale-110" : "bg-gray-500/50"
                            }`}
                    />
                ))}
            </div>
        </section>
    );
}
