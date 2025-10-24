import { Facebook, Instagram, Linkedin, Star } from "lucide-react";

const Footer = () => {
    return (
        <footer className="bg-neutral-950/40 text-gray-300 py-10 flex flex-col items-center justify-center">
            {/* Social Icons */}
            <div className="flex space-x-6 mb-6">
                <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition"
                >
                    <Facebook className="w-5 h-5" />
                </a>
                <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition"
                >
                    <Instagram className="w-5 h-5" />
                </a>
                <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition"
                >
                    <Linkedin className="w-5 h-5" />
                </a>
                <a
                    href="https://yelp.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition"
                >
                    <Star className="w-5 h-5" />
                </a>
            </div>

            {/* Divider Line */}
            <div className="w-10 border-b border-gray-500 mb-4"></div>

            {/* Copyright */}
            <p className="text-sm tracking-widest text-gray-400 text-center">
                COPYRIGHT © {new Date().getFullYear()} MARCI METZGER HOMES — ALL RIGHTS RESERVED
            </p>
        </footer>
    );
};

export default Footer;
