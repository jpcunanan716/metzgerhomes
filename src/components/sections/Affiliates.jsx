import affiliates1 from '/src/assets/images/affiliates1.png';
import affiliates2 from '/src/assets/images/affiliates2.png';
import affiliates3 from '/src/assets/images/affiliates3.png';
import affiliates4 from '/src/assets/images/affiliates4.png';

const Affiliates = () => {
    return (
        <section className="py-16 px-8 bg-neutral-950/40 backdrop-blur-sm">
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
                    {[affiliates1, affiliates2, affiliates3, affiliates4].map(
                        (img, i) => (
                            <div
                                key={i}
                                className="bg-white rounded-xl shadow-sm p-4 flex items-center justify-center transition hover:scale-105 duration-300"
                            >
                                <img
                                    src={img}
                                    alt={`Affiliate ${i + 1}`}
                                    className="w-full h-24 object-contain"
                                />
                            </div>
                        )
                    )}
                </div>
            </div>
        </section>
    );
};

export default Affiliates;
