import { Menu, X } from "lucide-react";
import { useState } from "react";
import logo from "../../assets/logoerbpo.jpg";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <img
              className="rounded-full"
              style={{ width: "25%" }}
              src={logo}
              alt="ERBPO Travel Logo"
            />
            <div className="text-2xl font-semibold text-blue-900">
              ERBPO<span className="text-blue-700">Travel</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection("para-quem")}
              className="text-gray-700 hover:text-blue-900 transition-colors"
            >
              Para Quem
            </button>
            <button
              onClick={() => scrollToSection("sobre")}
              className="text-gray-700 hover:text-blue-900 transition-colors"
            >
              Sobre
            </button>
            <button
              onClick={() => scrollToSection("servicos")}
              className="text-gray-700 hover:text-blue-900 transition-colors"
            >
              Serviços
            </button>
            <button
              onClick={() => scrollToSection("diferenciais")}
              className="text-gray-700 hover:text-blue-900 transition-colors"
            >
              Diferenciais
            </button>
            <button
              onClick={() => scrollToSection("contato")}
              className="px-6 py-2.5 bg-blue-900 text-white rounded hover:bg-blue-800 transition-colors"
            >
              Contato
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-gray-700"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col gap-4">
              <button
                onClick={() => scrollToSection("para-quem")}
                className="text-left text-gray-700 hover:text-blue-900 py-2"
              >
                Para Quem
              </button>
              <button
                onClick={() => scrollToSection("sobre")}
                className="text-left text-gray-700 hover:text-blue-900 py-2"
              >
                Sobre
              </button>
              <button
                onClick={() => scrollToSection("servicos")}
                className="text-left text-gray-700 hover:text-blue-900 py-2"
              >
                Serviços
              </button>
              <button
                onClick={() => scrollToSection("diferenciais")}
                className="text-left text-gray-700 hover:text-blue-900 py-2"
              >
                Diferenciais
              </button>
              <button
                onClick={() => scrollToSection("contato")}
                className="text-left px-6 py-2.5 bg-blue-900 text-white rounded hover:bg-blue-800 transition-colors"
              >
                Contato
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
