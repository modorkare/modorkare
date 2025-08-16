import { formatCurrency } from "@/lib/utils";
import { IProduct } from "@/types";
import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react"; // example heart icon

const ProductCard = ({ product }: { product: IProduct }) => {
  return (
    <Link
      href={`/products/${product._id}`}
      className="relative w-full sm:w-[50vw] md:w-[30vw] lg:w-[20vw] rounded-2xl overflow-hidden shadow-lg group"
    >
      {/* Product Image */}
      <div className="relative w-full aspect-[4/5]">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
        />
      </div>

      {/* Top Right Floating Elements */}
      <div className="absolute top-3 right-3 flex gap-2">
        <span className="bg-white text-gray-700 text-xs px-3 py-1 rounded-full shadow">
          Sunscreen
        </span>
        {/* <button className="bg-white/80 p-1 rounded-full shadow hover:bg-white">
          <Heart size={16} className="text-gray-700" />
        </button> */}
      </div>

      {/* Bottom Overlay */}
      <div className="absolute bottom-3 left-3 right-3 bg-white/80 backdrop-blur-md rounded-lg px-3 py-2">
        <h2 className="text-sm sm:text-lg font-semibold text-gray-900">
          {product.name}
        </h2>
        <p className="text-xs text-gray-700">
          {formatCurrency(product.price)}
        </p>
      </div>
    </Link>
  );
};

export default ProductCard;
