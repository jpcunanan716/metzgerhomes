const Map = () => {
    return (
        <section className="py-16 px-8 bg-neutral-950/40 backdrop-blur-sm">
            <div className="max-w-6xl mx-auto text-center">
                <h2 className="font-display font-thin text-5xl font-semibold text-white mb-6">
                    Visit Our Office
                </h2>
                <p className="font-info font-thin text-gray-300 mb-10">
                    THE RIDGE REALTY GROUP<br />
                    3190 NV-160 Ste F, Pahrump, NV 89048, United States
                </p>

                <div className="w-full h-[450px] rounded-2xl overflow-hidden shadow-lg border border-white/10">
                    <iframe
                        title="THE RIDGE REALTY GROUP Location"
                        src="https://www.google.com/maps?q=THE%20RIDGE%20REALTY%20GROUP%203190%20NV-160%20Ste%20F,%20Pahrump,%20NV%2089048,%20United%20States&output=embed"
                        width="100%"
                        height="100%"
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                </div>
            </div>
        </section>
    );
};

export default Map;
