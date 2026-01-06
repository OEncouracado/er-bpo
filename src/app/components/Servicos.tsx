import { Calculator, FileText, TrendingUp, CreditCard, Receipt, BarChart3 } from 'lucide-react';

export function Servicos() {
  const services = [
    {
      icon: Calculator,
      title: 'Contas a Pagar e Receber',
      description: 'Gestão completa de todas as movimentações financeiras, com controle rigoroso de prazos e conciliações.'
    },
    {
      icon: TrendingUp,
      title: 'Fluxo de Caixa',
      description: 'Acompanhamento diário do fluxo de caixa com relatórios claros e projeções para tomada de decisão.'
    },
    {
      icon: CreditCard,
      title: 'Gestão de Comissões',
      description: 'Controle detalhado de comissões e repasses de fornecedores, evitando perdas e garantindo precisão.'
    },
    {
      icon: Receipt,
      title: 'Conciliação Bancária',
      description: 'Conciliação automática de extratos bancários com lançamentos, garantindo integridade dos dados.'
    },
    {
      icon: FileText,
      title: 'Organização Documental',
      description: 'Arquivamento e gestão de documentos fiscais e financeiros de forma organizada e acessível.'
    },
    {
      icon: BarChart3,
      title: 'Relatórios Gerenciais',
      description: 'Dashboards e relatórios financeiros personalizados para acompanhamento estratégico do negócio.'
    }
  ];

  return (
    <section id="servicos" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl text-blue-900 mb-6">
            Nossos Serviços
          </h2>
          <p className="text-xl text-gray-600">
            Oferecemos soluções completas de gestão financeira, desenhadas especificamente 
            para as necessidades de agências de viagens.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-xl p-8 hover:shadow-lg transition-shadow"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 bg-blue-100 rounded-lg mb-6">
                <service.icon className="text-blue-900" size={28} />
              </div>
              <h3 className="text-xl text-gray-900 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
