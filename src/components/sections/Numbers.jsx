import { motion } from "framer-motion";
import numbersbg from "/src/assets/images/numbersbg.png";
import CountUp from "../common/CountUp";

export default function Numbers() {
    const stats = [
        { number: 90, label: "Clients helped in 2021", suffix: "+" },
        { number: 2.85, label: "Million in sales all across the board", suffix: "M" },
        { number: 30, label: "Years of experience", suffix: "+" },
        { number: 100, label: "Residential Sales in 2019", prefix: "TOP " },
    ];

    return (
        <section className="relative flex items-center justify-center text-white py-16 sm:py-20 md:py-28 overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0">
                <img
                    src={numbersbg}
                    alt="Background"
                    className="w-full h-full object-cover opacity-20"
                />
                <div className="absolute inset-0 bg-neutral-900/60" />
            </div>

            <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 w-full">
                <motion.h4
                    className="font-info uppercase tracking-widest text-sm sm:text-base mb-2"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    Results That Matter
                </motion.h4>

                <motion.h2
                    className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light mb-10 sm:mb-14 leading-tight"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    The Ridge Realty Group Team Advantage
                </motion.h2>

                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 max-w-5xl mx-auto">
                    {stats.map((item, i) => (
                        <motion.div
                            key={i}
                            className="text-center"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, delay: 0.5 + i * 0.2 }}
                        >
                            <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-2">
                                {item.prefix}
                                <CountUp
                                    from={0}
                                    to={item.number}
                                    separator=","
                                    direction="up"
                                    duration={1.5}
                                    className="inline count-up-text"
                                    startWhenVisible={true}
                                />
                                {item.suffix}
                            </h3>
                            <p className="text-xs sm:text-sm md:text-base text-gray-300">
                                {item.label}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
