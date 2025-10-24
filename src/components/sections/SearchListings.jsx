import { useState } from "react";
import { Search } from "lucide-react";
import searchbg from "/src/assets/images/searchbg.png";
import logo from "/src/assets/images/logowhite.png";

export default function SearchListings() {
    const [filters, setFilters] = useState({
        location: "",
        type: "",
        sortBy: "",
        bedrooms: "",
        baths: "",
        minPrice: "",
        maxPrice: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFilters({ ...filters, [name]: value });
    };

    const handleSearch = (e) => {
        e.preventDefault();
        console.log("Search with filters:", filters);
    };

    return (
        <section className="relative w-full bg-cover bg-center bg-no-repeat py-24">
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
                style={{ backgroundImage: `url(${searchbg})` }}
            ></div>

            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between w-[90%] max-w-6xl mx-auto gap-10">
                <div className="w-full lg:w-1/3 flex flex-col items-center lg:items-start text-center lg:text-left text-white">
                    <img src={logo} alt="Logo" className="w-75 mb-6 object-contain" />
                </div>
                <div className="w-full lg:w-2/3">
                    <h2 className="text-5xl font-display font-light text-center text-white mb-8 tracking-wide">
                        Find Your Dream Home
                    </h2>

                    <form
                        onSubmit={handleSearch}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
                    >
                        <div>
                            <label className="block text-sm font-medium text-white mb-2">
                                Location
                            </label>
                            <input
                                name="location"
                                value={filters.location}
                                onChange={handleChange}
                                placeholder="Enter city or area"
                                className="w-full border border-white/60 bg-transparent text-white rounded-md px-4 py-3 focus:ring-1 focus:ring-white focus:border-white placeholder-white"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-white mb-2">
                                Type
                            </label>
                            <select
                                name="type"
                                value={filters.type}
                                onChange={handleChange}
                                className="w-full border border-white/60 bg-transparent text-white rounded-md px-4 py-3 focus:ring-1 focus:ring-white focus:border-white appearance-none"
                                style={{
                                    backgroundImage:
                                        "url('data:image/svg+xml;utf8,<svg fill=\"white\" height=\"24\" viewBox=\"0 0 24 24\" width=\"24\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M7 10l5 5 5-5z\"/></svg>')",
                                    backgroundRepeat: "no-repeat",
                                    backgroundPosition: "right 1rem center",
                                    backgroundSize: "1rem",
                                }}
                            >
                                <option value="">Any Type</option>
                                <option value="house">House</option>
                                <option value="condo">Condo</option>
                                <option value="apartment">Apartment</option>
                                <option value="lot">Lot</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-white mb-2">
                                Sort By
                            </label>
                            <select
                                name="sortBy"
                                value={filters.sortBy}
                                onChange={handleChange}
                                className="w-full border border-white/60 bg-transparent text-white rounded-md px-4 py-3 focus:ring-1 focus:ring-white focus:border-white appearance-none"
                                style={{
                                    backgroundImage:
                                        "url('data:image/svg+xml;utf8,<svg fill=\"white\" height=\"24\" viewBox=\"0 0 24 24\" width=\"24\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M7 10l5 5 5-5z\"/></svg>')",
                                    backgroundRepeat: "no-repeat",
                                    backgroundPosition: "right 1rem center",
                                    backgroundSize: "1rem",
                                }}
                            >
                                <option value="">Default</option>
                                <option value="price_low">Price: Low to High</option>
                                <option value="price_high">Price: High to Low</option>
                                <option value="newest">Newest</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-white mb-2">
                                Bedrooms
                            </label>
                            <select
                                name="bedrooms"
                                value={filters.bedrooms}
                                onChange={handleChange}
                                className="w-full border border-white/60 bg-transparent text-white rounded-md px-4 py-3 focus:ring-1 focus:ring-white focus:border-white appearance-none"
                                style={{
                                    backgroundImage:
                                        "url('data:image/svg+xml;utf8,<svg fill=\"white\" height=\"24\" viewBox=\"0 0 24 24\" width=\"24\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M7 10l5 5 5-5z\"/></svg>')",
                                    backgroundRepeat: "no-repeat",
                                    backgroundPosition: "right 1rem center",
                                    backgroundSize: "1rem",
                                }}
                            >
                                <option value="">Any</option>
                                <option value="1">1+</option>
                                <option value="2">2+</option>
                                <option value="3">3+</option>
                                <option value="4">4+</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-white mb-2">
                                Baths
                            </label>
                            <select
                                name="baths"
                                value={filters.baths}
                                onChange={handleChange}
                                className="w-full border border-white/60 bg-transparent text-white rounded-md px-4 py-3 focus:ring-1 focus:ring-white focus:border-white appearance-none"
                                style={{
                                    backgroundImage:
                                        "url('data:image/svg+xml;utf8,<svg fill=\"white\" height=\"24\" viewBox=\"0 0 24 24\" width=\"24\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M7 10l5 5 5-5z\"/></svg>')",
                                    backgroundRepeat: "no-repeat",
                                    backgroundPosition: "right 1rem center",
                                    backgroundSize: "1rem",
                                }}
                            >
                                <option value="">Any</option>
                                <option value="1">1+</option>
                                <option value="2">2+</option>
                                <option value="3">3+</option>
                            </select>
                        </div>

                        <div className="flex gap-4">
                            <input
                                name="minPrice"
                                value={filters.minPrice}
                                onChange={handleChange}
                                type="number"
                                placeholder="₱ Min"
                                className="w-full border border-white/60 bg-transparent text-white rounded-md px-4 py-3 focus:ring-1 focus:ring-white focus:border-white placeholder-white"
                            />
                            <input
                                name="maxPrice"
                                value={filters.maxPrice}
                                onChange={handleChange}
                                type="number"
                                placeholder="₱ Max"
                                className="w-full border border-white/60 bg-transparent text-white rounded-md px-4 py-3 focus:ring-1 focus:ring-white focus:border-white placeholder-white"
                            />
                        </div>

                        <div className="lg:col-span-3 flex justify-center mt-4">
                            <button
                                type="submit"
                                className="flex items-center gap-3 bg-white/90 hover:bg-white text-black font-info font-semibold px-10 py-4 rounded-lg transition-all duration-200"
                            >
                                <Search className="w-5 h-5" />
                                Search Now
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
}