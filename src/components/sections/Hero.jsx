import heroImg from '/src/assets/images/heroimg.jpg';

const Hero = () => {
    return (
        <section className="relative h-screen flex items-center justify-center text-center overflow-hidden">
            {/* Background Image */}
            <img
                src={heroImg}
                alt="Hero Background"
                className="absolute top-0 left-0 w-full h-full object-cover opacity-50"
            />

            {/* Content */}
            <div className="relative z-10 text-white max-w-4xl px-8">
                <h1 className="font-display text-5xl mb-6 leading-tight">
                    Marci Metzger - Ridge Realty Group
                </h1>
                <div className="font-display flex flex-col items-center mb-10">
                    <p className="text-2xl mb-4 opacity-90">
                        Pahrump Realtor
                    </p>
                    <div className="w-45 h-0.5 bg-white"></div>
                </div>

                <div className="font-info gap-8 flex justify-center mb-4 flex-wrap gap-y-4">
                    <button className="px-5 py-3 w-35 text-xs font-semibold text-white border border-white hover:scale-105 hover:shadow-2xl hover:shadow-white-500/50 transition-all duration-300">
                        CONTACT US
                    </button>
                    <button className="px-5 py-3 w-35 text-xs font-semibold text-white border border-white hover:scale-105 hover:shadow-2xl hover:shadow-white-500/50 transition-all duration-300">
                        OUR PROPERTIES
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Hero;