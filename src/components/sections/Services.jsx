import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import service1 from "/src/assets/images/services1.png";
import service2 from "/src/assets/images/services2.png";
import service3 from "/src/assets/images/services3.png";

export default function Services() {
    const [current, setCurrent] = useState(1);
    const [hoveredIndex, setHoveredIndex] = useState(null);
    const [direction, setDirection] = useState(0);

    const services = [
        {
            image: service1,
            title: "Real Estate Done Right",
            description:
                "Nervous about your property adventure? Don’t be. Whether you're getting ready to buy or sell your residence, looking at investment properties, or just curious about the markets, our team ensures you get the best experience possible!",
        },
        {
            image: service2,
            title: "Commercial & Residential",
            description:
                "Large or small, condo or mansion, we can find it and get at the price that's right. Fixer-uppers? Luxury? We can help with all of it! We live, work, and play in this community. Happy to help you find where to put your hard-earned dollars.",
        },
        {
            image: service3,
            title: "Rely on Expertise",
            description:
                "If you have questions about affordability, credit, and loan options, trust us to connect you with the right people to get the answers you need in a timely fashion. We make sure you feel confident and educated every step of the way.",
        },
    ];

    const prevSlide = () => {
        setDirection(-1);
        setCurrent((prev) => (prev === 0 ? services.length - 1 : prev - 1));
    };

    const nextSlide = () => {
        setDirection(1);
        setCurrent((prev) => (prev === services.length - 1 ? 0 : prev + 1));
    };

    const getCardPosition = (index) => {
        if (index === current) return "center";
        if (index === (current - 1 + services.length) % services.length) return "left";
        if (index === (current + 1) % services.length) return "right";
        return "hidden";
    };

    return (
        <section className="bg-neutral-950/40 text-white py-20 overflow-hidden select-none">
            <h2 className="font-display text-center text-4xl md:text-5xl font-light tracking-widest">
                Our Services
            </h2>
            <p className="font-info font-thin text-center text-sm md:text-md uppercase tracking-widest mt-4 mb-12">
                Tailored Solutions for Every Real Estate Need
            </p>

            <div className="relative flex justify-center items-center h-[650px] md:h-[750px]">
                {/* Left Arrow */}
                <button
                    onClick={prevSlide}
                    className="absolute left-4 md:left-20 z-20 bg-white text-black rounded-full p-3 hover:bg-gray-200 transition shadow-lg"
                >
                    <ChevronLeft size={28} />
                </button>

                {/* Carousel cards */}
                <div className="relative font-info font-thin w-full h-full flex justify-center items-center">
                    <AnimatePresence mode="popLayout">
                        {services.map((service, index) => {
                            const position = getCardPosition(index);
                            if (position === "hidden") return null;

                            return (
                                <motion.div
                                    key={index}
                                    drag="x"
                                    dragConstraints={{ left: 0, right: 0 }}
                                    dragElastic={0.6}
                                    onDragEnd={(e, { offset, velocity }) => {
                                        const swipe = Math.abs(offset.x) * velocity.x;
                                        if (swipe < -1000) nextSlide();
                                        else if (swipe > 1000) prevSlide();
                                    }}
                                    animate={{
                                        x:
                                            position === "center"
                                                ? 0
                                                : position === "left"
                                                    ? "-80%"
                                                    : "80%",
                                        scale: position === "center" ? 1 : 0.75,
                                        opacity: position === "center" ? 1 : 0.4,
                                        zIndex: position === "center" ? 10 : 5,
                                    }}
                                    transition={{
                                        duration: 0.6,
                                        ease: "easeInOut",
                                    }}
                                    className="absolute w-[280px] md:w-[400px] lg:w-[500px] cursor-grab active:cursor-grabbing"
                                    onMouseEnter={() => setHoveredIndex(index)}
                                    onMouseLeave={() => setHoveredIndex(null)}
                                >
                                    <div className="relative overflow-hidden rounded-lg shadow-2xl group">
                                        <img
                                            src={service.image}
                                            alt={service.title}
                                            className="w-full h-[400px] md:h-[500px] lg:h-[600px] object-cover transition-transform duration-500 group-hover:scale-105"
                                        />

                                        {/* Hover overlay with description */}
                                        <motion.div
                                            initial={{ opacity: 0 }}
                                            animate={{
                                                opacity: hoveredIndex === index ? 1 : 0,
                                            }}
                                            transition={{ duration: 0.3 }}
                                            className="absolute inset-0 bg-black/70 flex flex-col justify-center items-center text-center p-6"
                                        >
                                            <h3 className="text-2xl font-thin mb-3">
                                                {service.title}
                                            </h3>
                                            <p className="text-sm text-gray-200 leading-relaxed">
                                                {service.description}
                                            </p>
                                        </motion.div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </div>

                {/* Right Arrow */}
                <button
                    onClick={nextSlide}
                    className="absolute right-4 md:right-20 z-20 bg-white text-black rounded-full p-3 hover:bg-gray-200 transition shadow-lg"
                >
                    <ChevronRight size={28} />
                </button>
            </div>
        </section>
    );
}
