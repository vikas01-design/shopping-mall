import { Heart, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { useCart } from "../context/CartContext";

// Curated fallback fashion images indexed by product id
const FALLBACK_IMAGES = [
  "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=400&h=500&fit=crop&crop=top",
  "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&h=500&fit=crop&crop=top",
  "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=400&h=500&fit=crop&crop=top",
  "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=500&fit=crop&crop=top",
  "https://images.unsplash.com/photo-1434389678369-182f4568e1cb?w=400&h=500&fit=crop&crop=top",
  "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=500&fit=crop&crop=top",
  "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=400&h=500&fit=crop&crop=top",
  "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=400&h=500&fit=crop&crop=top",
];

export default function ProductCard({ product }) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [added, setAdded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const { addToCart } = useCart();

  const fallbackSrc = FALLBACK_IMAGES[(product.id - 1) % FALLBACK_IMAGES.length];
  const imageSrc = imgError ? fallbackSrc : (product.image || fallbackSrc);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const displayPrice = product.price ?? product.salePrice ?? 0;
  const discountPct = product.originalPrice && product.originalPrice > displayPrice
    ? Math.round(((product.originalPrice - displayPrice) / product.originalPrice) * 100)
    : null;

  return (
    <div className="group relative flex flex-col rounded-2xl bg-white transition-all duration-300 hover:shadow-[0_12px_40px_rgba(0,0,0,0.10)] overflow-hidden cursor-pointer">

      {/* Image container */}
      <div className="relative overflow-hidden" style={{ aspectRatio: '4/5' }}>
        <img
          src={imageSrc}
          alt={product.name}
          onError={() => setImgError(true)}
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />

        {/* Top-left badge */}
        {product.badge ? (
          <span className={`absolute left-3 top-3 z-10 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white ${
            product.badge === 'SALE' ? 'bg-red-500' :
            product.badge === 'NEW'  ? 'bg-[#8E9AAF]' :
            product.badge === 'HOT'  ? 'bg-orange-500' :
                                       'bg-gray-900'
          }`}>
            {product.badge}
          </span>
        ) : discountPct ? (
          <span className="absolute left-3 top-3 z-10 rounded-full bg-[#EFD3D7] px-2.5 py-1 text-[10px] font-bold text-gray-800">
            {discountPct}% OFF
          </span>
        ) : null}

        {/* Wishlist */}
        <button
          onClick={(e) => { e.stopPropagation(); setIsWishlisted(!isWishlisted); }}
          className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/85 shadow-sm backdrop-blur-sm transition-transform hover:scale-110"
          aria-label="Toggle wishlist"
        >
          <Heart
            size={16}
            className={`transition-colors ${isWishlisted ? "fill-[#d63384] text-[#d63384]" : "text-gray-500"}`}
          />
        </button>

        {/* Add to Cart — slides up on hover */}
        <button
          onClick={handleAddToCart}
          className={`absolute bottom-0 left-0 w-full translate-y-full py-3.5 text-sm font-semibold text-white transition-all duration-300 group-hover:translate-y-0 flex items-center justify-center gap-2 ${
            added
              ? 'bg-green-500'
              : 'bg-gray-900 hover:bg-gray-700'
          }`}
        >
          {added ? (
            <>✓ Added to Cart</>
          ) : (
            <><ShoppingBag size={15} /> Add to Cart</>
          )}
        </button>
      </div>

      {/* Product info */}
      <div className="flex flex-col gap-1 px-4 py-3">
        <span className="text-[10px] font-bold uppercase tracking-widest text-[#8E9AAF]">
          {product.category}
        </span>

        <h3 className="font-serif text-[15px] font-semibold text-gray-900 leading-snug" style={{
          overflow: 'hidden',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical'
        }}>
          {product.name}
        </h3>

        {/* Stars */}
        <div className="flex items-center gap-1.5 mt-0.5">
          <div className="flex text-[11px] leading-none">
            {Array.from({ length: 5 }, (_, i) => (
              <span key={i} style={{ color: i < (product.rating || 4) ? '#D4AF37' : '#e5e7eb' }}>★</span>
            ))}
          </div>
          {product.reviews != null && (
            <span className="text-[12px] text-gray-400">({product.reviews})</span>
          )}
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mt-1 flex-wrap">
          <span className="text-[15px] font-bold text-gray-900">
            ₹{displayPrice.toLocaleString('en-IN')}
          </span>
          {product.originalPrice && (
            <span className="text-[13px] text-gray-400 line-through">
              ₹{product.originalPrice.toLocaleString('en-IN')}
            </span>
          )}
          {discountPct && (
            <span className="ml-auto text-[10px] font-bold text-green-600">
              Save {discountPct}%
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
