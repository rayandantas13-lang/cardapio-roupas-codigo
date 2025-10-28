import { useRoute, Link } from "wouter";
import { products } from "@/lib/products";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ShoppingCart, Check } from "lucide-react";
import { useState } from "react";

export default function ProductDetail() {
  const [route, params] = useRoute("/produto/:id");
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [addedToCart, setAddedToCart] = useState(false);

  const product = products.find((p) => p.id === params?.id);

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Produto não encontrado
          </h1>
          <Link href="/catalogo">
            <a className="text-blue-600 hover:text-blue-700 font-medium">
              Voltar ao catálogo
            </a>
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      alert("Por favor, selecione tamanho e cor");
      return;
    }

    const message = `Olá! Gostaria de comprar:\n\nProduto: ${product.name}\nTamanho: ${selectedSize}\nCor: ${selectedColor}\nPreço: R$ ${product.price.toFixed(2)}`;
    const encodedMessage = encodeURIComponent(message);
    window.open(
      `https://wa.me/5562992505600?text=${encodedMessage}`,
      "_blank"
    );

    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        {/* Back Button */}
        <Link href="/catalogo">
          <a className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium mb-8">
            <ArrowLeft className="w-5 h-5" />
            Voltar ao catálogo
          </a>
        </Link>

        {/* Product Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white p-8 rounded-lg shadow-md">
          {/* Image */}
          <div className="flex items-center justify-center bg-gray-100 rounded-lg overflow-hidden h-96">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Info */}
          <div>
            <div className="mb-6">
              <span className="inline-block bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-semibold mb-4">
                {product.category}
              </span>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                {product.name}
              </h1>
              <p className="text-gray-600 text-lg">{product.description}</p>
            </div>

            {/* Price */}
            <div className="mb-8 pb-8 border-b border-gray-200">
              <p className="text-4xl font-bold text-blue-600">
                R$ {product.price.toFixed(2)}
              </p>
            </div>

            {/* Size Selection */}
            <div className="mb-6">
              <label className="block text-lg font-bold text-gray-900 mb-3">
                Tamanho
              </label>
              <div className="flex gap-3 flex-wrap">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 rounded-lg font-semibold transition ${
                      selectedSize === size
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 text-gray-700 border border-gray-200 hover:border-blue-600"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Selection */}
            <div className="mb-8">
              <label className="block text-lg font-bold text-gray-900 mb-3">
                Cor
              </label>
              <div className="flex gap-3 flex-wrap">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 rounded-lg font-semibold transition ${
                      selectedColor === color
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 text-gray-700 border border-gray-200 hover:border-blue-600"
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Add to Cart Button */}
            <Button
              onClick={handleAddToCart}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-bold text-lg flex items-center justify-center gap-2"
            >
              {addedToCart ? (
                <>
                  <Check className="w-5 h-5" />
                  Redirecionando para WhatsApp...
                </>
              ) : (
                <>
                  <ShoppingCart className="w-5 h-5" />
                  Comprar Agora
                </>
              )}
            </Button>

            {/* Additional Info */}
            <div className="mt-8 pt-8 border-t border-gray-200">
              <h3 className="font-bold text-gray-900 mb-4">Informações</h3>
              <ul className="space-y-2 text-gray-600">
                <li>✓ Frete rápido e seguro</li>
                <li>✓ Qualidade garantida</li>
                <li>✓ Suporte ao cliente 24/7</li>
                <li>✓ Pagamento seguro via WhatsApp</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

