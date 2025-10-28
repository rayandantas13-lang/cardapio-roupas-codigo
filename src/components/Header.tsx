import { Link } from "wouter";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/">
            <a className="flex items-center gap-2 font-bold text-xl text-gray-900 hover:text-gray-700 transition">
              <ShoppingBag className="w-6 h-6 text-blue-600" />
              <span>Fashion Store</span>
            </a>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/">
              <a className="text-gray-700 hover:text-blue-600 transition font-medium">
                Início
              </a>
            </Link>
            <Link href="/catalogo">
              <a className="text-gray-700 hover:text-blue-600 transition font-medium">
                Catálogo
              </a>
            </Link>
            <a
              href="https://wa.me/5562992505600?text=Olá!%20Gostaria%20de%20fazer%20um%20pedido"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-700 hover:text-blue-600 transition font-medium"
            >
              Contato
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 flex flex-col gap-4 border-t border-gray-200 pt-4">
            <Link href="/">
              <a
                className="text-gray-700 hover:text-blue-600 transition font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Início
              </a>
            </Link>
            <Link href="/catalogo">
              <a
                className="text-gray-700 hover:text-blue-600 transition font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Catálogo
              </a>
            </Link>
            <a
              href="https://wa.me/5562992505600?text=Olá!%20Gostaria%20de%20fazer%20um%20pedido"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-700 hover:text-blue-600 transition font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contato
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}

