export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-blue-950 text-white py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Logo e Descrição */}
          <div>
            <div className="text-2xl font-semibold mb-4">
              BPO<span className="text-blue-400">Travel</span>
            </div>
            <p className="text-blue-200 text-sm">
              BPO Financeiro especializado em agências de viagens desde 1999. 
              Credibilidade, segurança e organização para o seu negócio.
            </p>
          </div>

          {/* Links Rápidos */}
          <div>
            <h3 className="text-lg mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <a href="#para-quem" className="text-blue-200 hover:text-white transition-colors text-sm">
                  Para Quem
                </a>
              </li>
              <li>
                <a href="#sobre" className="text-blue-200 hover:text-white transition-colors text-sm">
                  Sobre
                </a>
              </li>
              <li>
                <a href="#servicos" className="text-blue-200 hover:text-white transition-colors text-sm">
                  Serviços
                </a>
              </li>
              <li>
                <a href="#diferenciais" className="text-blue-200 hover:text-white transition-colors text-sm">
                  Diferenciais
                </a>
              </li>
              <li>
                <a href="#contato" className="text-blue-200 hover:text-white transition-colors text-sm">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="text-lg mb-4">Contato</h3>
            <ul className="space-y-2 text-sm text-blue-200">
              <li>contato@bpotravel.com.br</li>
              <li>(11) 4004-1234</li>
              <li>São Paulo, SP</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-blue-900 pt-8 text-center text-sm text-blue-200">
          <p>© {currentYear} BPOTravel. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
