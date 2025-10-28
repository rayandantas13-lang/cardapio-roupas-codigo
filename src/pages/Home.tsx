import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, Shirt, Zap, Truck } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Estilo e Qualidade em Cada Peça
            </h1>
            <p className="text-lg md:text-xl text-blue-100 mb-8">
              Descubra nossa coleção exclusiva de roupas para todas as ocasiões. Qualidade premium com preços acessíveis.
            </p>
            <Link href="/catalogo">
              <a>
                <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
                  Explorar Catálogo
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </a>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
            Por Que Escolher Nossa Loja?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition">
              <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-4">
                <Shirt className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Coleção Variada</h3>
              <p className="text-gray-600">
                Encontre roupas para todos os estilos e ocasiões. De casual a formal, temos tudo que você precisa.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition">
              <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-4">
                <Zap className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Preços Competitivos</h3>
              <p className="text-gray-600">
                Qualidade premium com os melhores preços do mercado. Aproveite nossas promoções exclusivas.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition">
              <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-4">
                <Truck className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Entrega Rápida</h3>
              <p className="text-gray-600">
                Pedidos processados com agilidade. Contacte-nos pelo WhatsApp para mais informações.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Pronto para Começar?
          </h2>
          <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
            Navegue por nosso catálogo completo e encontre as roupas perfeitas para você. Faça seu pedido pelo WhatsApp!
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Link href="/catalogo">
              <a>
                <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 w-full md:w-auto">
                  Ver Catálogo
                </Button>
              </a>
            </Link>
            <a
              href="https://wa.me/5562992505600?text=Olá!%20Gostaria%20de%20fazer%20um%20pedido"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button size="lg" className="bg-green-500 hover:bg-green-600 w-full md:w-auto">
                Contato WhatsApp
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

