import { X, Plus, Minus, Check } from "lucide-react";
import { useState } from "react";

function FilterGroup({ title, children }) {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <div className="border-b border-gray-100 py-6 last:border-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between font-serif text-[18px] text-gray-900"
      >
        {title}
        {isOpen ? <Minus size={16} className="text-[#8E9AAF]" /> : <Plus size={16} className="text-[#8E9AAF]" />}
      </button>
      <div className={`mt-4 overflow-hidden transition-all duration-300 ${isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"}`}>
        {children}
      </div>
    </div>
  );
}

export default function FilterSidebar({ isOpen, onClose }) {
  const [selectedSize, setSelectedSize] = useState("M");
  const [selectedColor, setSelectedColor] = useState("Pink");

  const categories = ["Women's Wear", "Kids Wear", "Sarees", "Ethnic Wear"];
  const occasions = ["Casual", "Festive", "Wedding", "Party Wear", "Office Wear"];
  const sizes = ["XS", "S", "M", "L", "XL", "XXL"];
  
  const colors = [
    { name: "Black", hex: "#111" },
    { name: "White", hex: "#FFF", border: true },
    { name: "Pink", hex: "#F4A7B9" },
    { name: "Blue", hex: "#7BA7BC" },
    { name: "Green", hex: "#8DB48E" },
    { name: "Beige", hex: "#D4C5A9" },
    { name: "Maroon", hex: "#800000" },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-[280px] bg-white p-6 shadow-2xl transition-transform duration-300 lg:static lg:z-auto lg:w-[260px] lg:translate-x-0 lg:bg-transparent lg:p-0 lg:shadow-none ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between mb-6 lg:mb-2">
          <h2 className="font-serif text-2xl lg:text-xl font-semibold">Filters</h2>
          <div className="flex items-center gap-4">
            <button className="text-sm font-medium text-[#8E9AAF] hover:text-[#7a8599]">
              Clear All
            </button>
            <button onClick={onClose} className="lg:hidden">
              <X size={24} className="text-gray-600" />
            </button>
          </div>
        </div>

        <div className="h-[calc(100vh-100px)] overflow-y-auto no-scrollbar pb-20 lg:h-auto lg:pb-0">
          <FilterGroup title="Category">
            <div className="flex flex-col gap-3">
              {categories.map((cat) => (
                <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" className="h-4 w-4 rounded border-gray-300 text-[#8E9AAF] focus:ring-[#8E9AAF]" />
                  <span className="text-[14px] text-gray-600 group-hover:text-gray-900">{cat}</span>
                </label>
              ))}
            </div>
          </FilterGroup>

          <FilterGroup title="Price Range">
            <div className="px-1">
              <input 
                type="range" 
                min="500" 
                max="10000" 
                className="w-full accent-[#8E9AAF]" 
              />
              <div className="mt-2 flex items-center justify-between text-sm text-gray-600">
                <span>₹500</span>
                <span>₹10,000</span>
              </div>
            </div>
          </FilterGroup>

          <FilterGroup title="Size">
            <div className="grid grid-cols-3 gap-2">
              {sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`rounded-full border py-1.5 text-xs font-medium transition-colors ${
                    selectedSize === size
                      ? "border-[#8E9AAF] bg-[#8E9AAF] text-white"
                      : "border-[#8E9AAF] bg-white text-[#8E9AAF] hover:bg-[#8E9AAF]/10"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </FilterGroup>

          <FilterGroup title="Color">
            <div className="flex flex-wrap gap-3">
              {colors.map((c) => (
                <button
                  key={c.name}
                  onClick={() => setSelectedColor(c.name)}
                  className={`relative flex h-7 w-7 items-center justify-center rounded-full transition-transform hover:scale-110 ${
                    c.border ? "border border-gray-200" : ""
                  } ${selectedColor === c.name ? "ring-2 ring-[#8E9AAF] ring-offset-2" : ""}`}
                  style={{ backgroundColor: c.hex }}
                  title={c.name}
                >
                  {selectedColor === c.name && c.name !== "White" && (
                    <Check size={14} className="text-white" />
                  )}
                  {selectedColor === c.name && c.name === "White" && (
                    <Check size={14} className="text-gray-800" />
                  )}
                </button>
              ))}
            </div>
          </FilterGroup>

          <FilterGroup title="Occasion">
            <div className="flex flex-col gap-3">
              {occasions.map((occ) => (
                <label key={occ} className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" className="h-4 w-4 rounded border-gray-300 text-[#8E9AAF] focus:ring-[#8E9AAF]" />
                  <span className="text-[14px] text-gray-600 group-hover:text-gray-900">{occ}</span>
                </label>
              ))}
            </div>
          </FilterGroup>
        </div>
      </aside>
    </>
  );
}
