import { useState, useMemo } from "react";
import { ChevronDown, Filter, ChevronLeft, ChevronRight, Truck, RefreshCw, Lock, Star } from "lucide-react";
import FilterSidebar from "./FilterSidebar";
import ProductCard from "./ProductCard";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { products } from "../data/products";

export default function ShopPage() {
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("Relevance");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const categoryPills = [
    "All", "Women's Wear", "Ethnic Wear", "Kids Wear", "Sarees",
    "New Arrivals", "Best Sellers", "Wedding Collection", "Festival Collection"
  ];

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (activeCategory !== "All") {
      const map = {
        "Women's Wear": "WOMEN'S WEAR",
        "Ethnic Wear": "ETHNIC WEAR",
        "Kids Wear": "KIDS WEAR",
        "Sarees": "SAREES",
      };
      if (map[activeCategory]) {
        list = list.filter(p => p.category === map[activeCategory]);
      }
    }

    switch (sortBy) {
      case "Price: Low to High":
        list.sort((a, b) => a.price - b.price);
        break;
      case "Price: High to Low":
        list.sort((a, b) => b.price - a.price);
        break;
      case "Highest Rated":
        list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      case "Best Selling":
        list.sort((a, b) => (b.reviews || 0) - (a.reviews || 0));
        break;
      default:
        break;
    }
    return list;
  }, [activeCategory, sortBy]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] font-sans">
      <Navbar />

      <div className="pb-24 lg:pb-0 pt-24">
        {/* 1. BREADCRUMB NAVIGATION */}
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <nav className="text-[13px] text-[#8E9AAF]">
            Home <span className="mx-2">/</span> <span className="text-gray-900">Shop</span>
          </nav>
        </div>

        {/* 2. SHOP HEADER */}
        <div className="border-b border-[#CBC0D3] py-12 text-center px-4">
          <h1 className="font-serif text-[42px] font-semibold text-gray-900">Our Collection</h1>
          <p className="mt-4 text-[16px] font-light text-[#8E9AAF]">
            Discover timeless fashion pieces curated for modern elegance.
          </p>
          <div className="mt-6 inline-block rounded-full bg-[#EFD3D7] px-4 py-1.5 text-sm font-medium text-gray-800">
            {filteredProducts.length} Products Available
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8">

            {/* 3. FILTER SIDEBAR */}
            <FilterSidebar
              isOpen={isMobileFilterOpen}
              onClose={() => setIsMobileFilterOpen(false)}
            />

            {/* 4. RIGHT COLUMN */}
            <div className="flex-1 min-w-0">

              {/* Category Pills & Sort */}
              <div className="sticky top-[76px] z-30 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#FAFAFA] py-4">
                <div className="flex overflow-x-auto no-scrollbar gap-2 pb-2 sm:pb-0">
                  {categoryPills.map((pill) => (
                    <button
                      key={pill}
                      onClick={() => handleCategoryChange(pill)}
                      className={`whitespace-nowrap rounded-full border px-4 py-2 text-[14px] transition-colors ${
                        activeCategory === pill
                          ? "border-[#CBC0D3] bg-[#EFD3D7] font-bold text-gray-900"
                          : "border-[#8E9AAF] bg-white text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      {pill}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-sm text-gray-500">Sort By:</span>
                  <div className="relative">
                    <select
                      value={sortBy}
                      onChange={e => setSortBy(e.target.value)}
                      className="appearance-none rounded-md border border-gray-200 bg-white py-2 pl-3 pr-8 text-sm text-gray-700 outline-none focus:border-[#8E9AAF]"
                    >
                      <option>Relevance</option>
                      <option>Newest First</option>
                      <option>Best Selling</option>
                      <option>Price: Low to High</option>
                      <option>Price: High to Low</option>
                      <option>Highest Rated</option>
                    </select>
                    <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Product Grid */}
              {paginatedProducts.length > 0 ? (
                <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
                  {paginatedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="mt-16 text-center py-20">
                  <p className="font-serif text-2xl text-gray-400">No products found</p>
                  <button
                    onClick={() => handleCategoryChange('All')}
                    className="mt-4 text-sm text-[#8E9AAF] hover:underline"
                  >
                    Clear filters
                  </button>
                </div>
              )}

              {/* Promo Banner */}
              <div className="my-16 overflow-hidden rounded-2xl bg-gradient-to-r from-[#EFD3D7] to-[#CBC0D3]">
                <div className="flex flex-col md:flex-row items-center justify-between px-8 md:px-16 py-12 md:py-20 relative">
                  <div className="relative z-10 max-w-md text-center md:text-left">
                    <span className="text-sm font-bold tracking-widest text-gray-700 uppercase">Limited Time Offer</span>
                    <h2 className="mt-4 font-serif text-[32px] font-bold text-gray-900 md:text-[40px] leading-tight">Summer Fashion Sale</h2>
                    <p className="mt-2 text-lg text-gray-800">Up to 40% OFF on selected collections</p>
                    <button className="mt-8 rounded bg-[#8E9AAF] px-8 py-3 font-medium text-white transition-colors hover:bg-gray-700">
                      Shop Now &rarr;
                    </button>
                  </div>
                  <div className="absolute right-0 top-0 h-full w-1/2 opacity-20 pointer-events-none hidden md:block">
                    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="h-full w-full object-cover transform translate-x-1/4 scale-150">
                      <path fill="#ffffff" d="M47.7,-57.2C59.5,-47.3,65.3,-29.4,66.8,-11.9C68.3,5.5,65.5,22.6,56.1,36.5C46.7,50.3,30.8,61,12.5,65.2C-5.8,69.5,-26.4,67.3,-41.7,56.7C-56.9,46.2,-66.7,27.3,-68.8,7.9C-70.9,-11.5,-65.2,-31.4,-52.3,-41.8C-39.3,-52.1,-19.7,-52.8,-0.7,-51.9C18.2,-51.1,36,-48.6,47.7,-57.2Z" transform="translate(100 100)" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-8 flex items-center justify-center gap-2">
                  <button
                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="flex items-center gap-1 text-[14px] text-gray-500 hover:text-gray-900 mr-4 disabled:opacity-30"
                  >
                    <ChevronLeft size={16} /> Previous
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-medium transition-colors ${
                        page === currentPage
                          ? "bg-[#8E9AAF] text-white"
                          : "text-gray-600 hover:bg-[#EFD3D7]"
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                  <button
                    onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="flex items-center gap-1 text-[14px] text-gray-500 hover:text-gray-900 ml-4 disabled:opacity-30"
                  >
                    Next <ChevronRight size={16} />
                  </button>
                </div>
              )}

            </div>
          </div>
        </div>

        {/* Recently Viewed */}
        <div className="border-t border-gray-200 bg-white py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-serif text-3xl font-semibold text-gray-900">You May Also Like</h2>
            </div>
            <div className="flex gap-6 overflow-x-auto no-scrollbar pb-4">
              {products.slice(0, 5).map((product) => (
                <div key={product.id} className="min-w-[200px] sm:min-w-[240px] shrink-0">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="border-t border-gray-100 bg-[#FAFAFA] py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
              {[
                { icon: Truck, title: "Free Shipping", sub: "On orders above ₹999" },
                { icon: RefreshCw, title: "Easy Returns", sub: "7-day hassle-free returns" },
                { icon: Lock, title: "Secure Payments", sub: "100% safe & encrypted" },
                { icon: Star, title: "Quality Assured", sub: "Curated premium fabrics" }
              ].map((badge, idx) => (
                <div key={idx} className="flex flex-col items-center text-center rounded-xl bg-white p-6 shadow-sm">
                  <badge.icon size={36} className="mb-4 text-[#8E9AAF]" strokeWidth={1.5} />
                  <h4 className="font-serif text-lg font-semibold text-gray-900">{badge.title}</h4>
                  <p className="mt-2 text-sm text-gray-500">{badge.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      <Footer />

      {/* Mobile Floating Filter Button */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 lg:hidden">
        <button
          onClick={() => setIsMobileFilterOpen(true)}
          className="flex items-center gap-2 rounded-full bg-gray-900 px-6 py-3 font-medium text-white shadow-xl"
        >
          <Filter size={18} /> Filters
        </button>
      </div>
    </div>
  );
}
