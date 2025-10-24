import headshot from '/src/assets/images/headshotimg.png';
import logo from '/src/assets/images/logo.png';

const About = () => {
    return (
        <section className="min-h-screen flex items-center justify-center px-8 py-20 bg-neutral-950/40">
            <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                {/* Left Side - Image */}
                <div className="w-full h-full">
                    <img
                        src={headshot}
                        alt="About"
                        className="w-full h-full object-cover rounded-lg shadow-2xl"
                    />
                </div>

                {/* Right Side - Text */}
                <div className="font-info flex flex-col justify-center">
                    <h2 className="font-display text-7xl font-bold mb-6 text-white font-light">
                        Marci J Metzger
                    </h2>
                    <p className="text-lg text-gray-400 leading-relaxed mb-4 font-normal">
                        With over 30 years of experience in the Pahrump real estate market,
                        Marci was a REALTOR, then licensed Broker, in Washington State.
                        Now, she is enjoying the sunshine, and helping clients in Southern Nevada.
                        Having helped buyers and sellers in many markets since 1995, she is a wealth of knowledge.
                    </p>
                    <p className="font-display text-2xl text-white/80 font-bold leading-relaxed mb-4 underline">
                        In Her Words
                    </p>
                    <p className="text-lg text-gray-400 leading-relaxed">
                        "I love that small-town feeling that our community offers.
                        Spectacular golf courses, parks, pool, and easy access to Las Vegas
                        make Pahrump a great place to call home. Working or retired,
                        fast-paced or looking to relax... there's a place for you here!
                        I enjoy living in the Mountain Falls community and will strive
                        to find you a home that will suit you just as this community does me."
                    </p>
                </div>
            </div>
        </section>
    );
};

export default About;