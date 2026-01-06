import { MessageCircle, Phone } from 'lucide-react';

export function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('contato');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openWhatsApp = () => {
    window.open('https://wa.me/5511999999999', '_blank');
  };

  return (
    <section className="pt-32 pb-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl lg:text-6xl text-blue-900 mb-6">
            BPO Financeiro especializado em agências de viagens
          </h1>
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            Gestão financeira completa e consultiva para agências de viagens que buscam 
            organização, segurança e crescimento sustentável no setor de turismo.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={openWhatsApp}
              className="w-full sm:w-auto px-8 py-4 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              <MessageCircle size={20} />
              Falar no WhatsApp
            </button>
            <button
              onClick={scrollToContact}
              className="w-full sm:w-auto px-8 py-4 bg-blue-900 hover:bg-blue-800 text-white rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              <Phone size={20} />
              Solicitar Contato
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
