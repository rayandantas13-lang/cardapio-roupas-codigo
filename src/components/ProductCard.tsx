import { Link } from "wouter";
import { Product } from "@/lib/products";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const handleWhatsAppClick = () => {
    const message = `Olá! Gostaria de comprar: ${product.name} - R$ ${product.price.toFixed(2)}`;
    const encodedMessage = encodeURIComponent(message);
    window.open(
      `https://wa.me/5562992505600?text=${encodedMessage}`,
      "_blank"
    );
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition overflow-hidden">
      {/* Product Image */}
      <div className="relative overflow-hidden bg-gray-200 h-64">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition"
        />
        <div className="absolute top-2 right-2 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
          {product.category}
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4">
        <h3 className="font-bold text-lg text-gray-900 mb-2 line-clamp-2">
          {product.name}
        </h3>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {product.description}
        </p>

        {/* Price */}
        <div className="mb-4">
          <p className="text-2xl font-bold text-blue-600">
            R$ {product.price.toFixed(2)}
          </p>
        </div>

        {/* Sizes */}
        <div className="mb-4">
          <p className="text-xs text-gray-500 font-semibold mb-2">Tamanhos:</p>
          <div className="flex gap-2 flex-wrap">
            {product.sizes.map((size) => (
              <span
                key={size}
                className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded font-medium"
              >
                {size}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Link href={`/produto/${product.id}`}>
            <a className="flex-1">
              <Button variant="outline" className="w-full">
                Ver Detalhes
              </Button>
            </a>
          </Link>
          <Button
            onClick={handleWhatsAppClick}
            className="flex-1 bg-green-600 hover:bg-green-700"
          >
            <ShoppingCart className="w-4 h-4 mr-2" />
            Comprar
          </Button>
        </div>
      </div>
    </div>
  );
}

