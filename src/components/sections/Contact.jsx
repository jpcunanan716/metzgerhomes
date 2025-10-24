import { Phone, MapPin, Clock, Send, MessageCircle } from "lucide-react";

export default function Contact() {
    return (
        <section className="bg-neutral-950/40 text-white-900 py-20">
            <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-start">
                {/* LEFT — Contact Form */}
                <div>
                    <h2 className="font-display font-thin text-4xl font-light tracking-wide mb-8">Send Message</h2>

                    <form className="space-y-6">
                        <div>
                            <input
                                type="text"
                                placeholder="Name"
                                className="w-full border-b border-white-300 focus:border-white outline-none py-2 bg-transparent"
                            />
                        </div>
                        <div>
                            <input
                                type="email"
                                placeholder="Email*"
                                className="w-full border-b border-white-300 focus:border-white outline-none py-2 bg-transparent"
                                required
                            />
                        </div>
                        <div>
                            <textarea
                                placeholder="Message"
                                className="w-full border-b border-white-300 focus:border-white outline-none py-2 bg-transparent h-28 resize-none"
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            className="flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full hover:bg-white-800 transition"
                        >
                            <Send size={18} />
                            <span>Send</span>
                        </button>
                    </form>
                </div>

                {/* RIGHT — Contact Info */}
                <div className="space-y-8">
                    <h2 className="font-display font-thin text-4xl font-light tracking-wide text-white-800">
                        Call or Visit
                    </h2>

                    <a
                        href="https://wa.me/12069196886"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-emerald-600 text-white px-5 py-3 rounded-full hover:bg-emerald-700 transition"
                    >
                        <MessageCircle size={20} />
                        Message us on WhatsApp
                    </a>

                    <div className="space-y-4 text-sm">
                        <p className="font-medium text-white-800">
                            Marci Metzger – THE RIDGE REALTY GROUP
                        </p>

                        <div className="flex items-start gap-2">
                            <MapPin className="mt-1" size={18} />
                            <p>
                                3190 HW-160, Suite F,
                                <br />
                                Pahrump, Nevada 89048, United States
                            </p>
                        </div>

                        <div className="flex items-center gap-2">
                            <Phone size={18} />
                            <a href="tel:12069196886" className="hover:underline">
                                (206) 919-6886
                            </a>
                        </div>

                        <div className="flex items-start gap-2">
                            <Clock size={18} />
                            <div>
                                <p>
                                    <strong>Office Hours:</strong> 8:00 am – 7:00 pm daily
                                </p>
                                <p className="text-white-500 text-sm">
                                    Appointments outside office hours available upon request.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
