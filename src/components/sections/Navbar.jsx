import { useState, useEffect } from 'react';
import logo from '/src/assets/images/logowhite.png';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isVisible, setIsVisible] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            // When near the top (e.g. < 200px), show the navbar again
            if (currentScrollY < 200) {
                setIsVisible(true);
            } else if (currentScrollY > lastScrollY) {
                // Scrolling down → hide navbar
                setIsVisible(false);
            }

            setLastScrollY(currentScrollY);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [lastScrollY]);

    return (
        <>
            <nav
                className={`fixed top-0 left-0 right-0 z-50 bg-opacity-30 transition-all duration-500 ${isVisible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
                    }`}
            >
                <div className="mx-auto px-8 py-8">
                    <div className="flex justify-between items-center font-display">
                        <a href="#" className="text-white text-xl font-bold">
                            <img src={logo} alt="Logo" className="h-15" />
                        </a>

                        {/* Menu Button */}
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-white focus:outline-none z-50 relative w-6 h-6"
                        >
                            <div className="relative w-full h-full flex items-center justify-center">
                                <span
                                    className={`absolute h-0.5 w-6 bg-white transform transition-all duration-300 ease-in-out ${isOpen ? 'rotate-45 translate-y-0' : '-translate-y-2'
                                        }`}
                                ></span>
                                <span
                                    className={`absolute h-0.5 w-6 bg-white transition-all duration-300 ease-in-out ${isOpen ? 'opacity-0 scale-0' : 'opacity-100 scale-100'
                                        }`}
                                ></span>
                                <span
                                    className={`absolute h-0.5 w-6 bg-white transform transition-all duration-300 ease-in-out ${isOpen ? '-rotate-45 translate-y-0' : 'translate-y-2'
                                        }`}
                                ></span>
                            </div>
                        </button>
                    </div>
                </div>
            </nav>

            {/* Fullscreen Menu */}
            <div
                className={`fixed top-0 left-0 right-0 bg-opacity-95 backdrop-blur-xl z-40 transition-all duration-500 ease-in-out ${isOpen ? 'h-[100vh] opacity-100' : 'h-0 opacity-0'
                    } overflow-hidden`}
            >
                <div className="flex flex-col items-center justify-center h-full">
                    <ul className="flex flex-col gap-8 text-center">
                        <li>
                            <a
                                href="#home"
                                className="text-white text-4xl md:text-5xl font-light hover:opacity-70 transition-opacity block"
                                onClick={() => setIsOpen(false)}
                            >
                                HOME
                            </a>
                        </li>
                        <li>
                            <a
                                href="#about"
                                className="text-white text-4xl md:text-5xl font-light hover:opacity-70 transition-opacity block"
                                onClick={() => setIsOpen(false)}
                            >
                                LISTINGS
                            </a>
                        </li>
                        <li>
                            <a
                                href="#services"
                                className="text-white text-4xl md:text-5xl font-light hover:opacity-70 transition-opacity block"
                                onClick={() => setIsOpen(false)}
                            >
                                LET'S MOVE
                            </a>
                        </li>
                        <li>
                            <a
                                href="#contact"
                                className="text-white text-4xl md:text-5xl font-light hover:opacity-70 transition-opacity block"
                                onClick={() => setIsOpen(false)}
                            >
                                ABOUT US
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </>
    );
};

export default Navbar;
