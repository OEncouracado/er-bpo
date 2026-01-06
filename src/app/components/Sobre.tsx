import { Award, Users, TrendingUp } from 'lucide-react';

export function Sobre() {
  const highlights = [
    {
      icon: Award,
      title: 'Desde 1999',
      description: 'Mais de 25 anos de experiência no setor de turismo'
    },
    {
      icon: Users,
      title: 'Atendimento Humano',
      description: 'Consultoria personalizada e próxima à sua realidade'
    },
    {
      icon: TrendingUp,
      title: 'Foco em Resultados',
      description: 'Compromisso com a saúde financeira do seu negócio'
    }
  ];

  return (
    <section id="sobre" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl text-blue-900 mb-6">
            Sobre a empresa
          </h2>
          <p className="text-xl text-gray-600">
            Somos uma empresa especializada em BPO Financeiro para o setor de turismo, 
            com presença consolidada no mercado desde 1999. Nossa missão é oferecer 
            segurança, organização e visibilidade financeira para agências de viagens, 
            permitindo que nossos clientes foquem no que fazem de melhor: criar experiências 
            inesquecíveis para seus viajantes.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {highlights.map((item, index) => (
            <div key={index} className="bg-white rounded-xl p-8 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-6">
                <item.icon className="text-blue-900" size={32} />
              </div>
              <h3 className="text-xl text-gray-900 mb-3">
                {item.title}
              </h3>
              <p className="text-gray-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="max-w-3xl mx-auto mt-16 text-center">
          <p className="text-lg text-gray-600">
            Trabalhamos com abordagem consultiva e humana, entendendo as particularidades 
            de cada agência. Nossa equipe conhece profundamente as nuances do mercado de 
            turismo e está preparada para apoiar o crescimento sustentável do seu negócio.
          </p>
        </div>
      </div>
    </section>
  );
}
