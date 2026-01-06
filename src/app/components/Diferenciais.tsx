import { Target, Briefcase, HeadphonesIcon, Shield } from 'lucide-react';

export function Diferenciais() {
  const differentials = [
    {
      icon: Target,
      title: 'Especialização no Setor de Turismo',
      description: 'Conhecemos as particularidades, sazonalidades e desafios específicos de agências de viagens. Não somos um BPO genérico.'
    },
    {
      icon: Briefcase,
      title: 'Conhecimento Prático do Mercado',
      description: 'Mais de 25 anos trabalhando exclusivamente com o setor de turismo. Entendemos comissões, repasses, fornecedores e operação.'
    },
    {
      icon: HeadphonesIcon,
      title: 'Atendimento Consultivo',
      description: 'Não apenas executamos processos: orientamos, sugerimos melhorias e atuamos como parceiros estratégicos da sua agência.'
    },
    {
      icon: Shield,
      title: 'Segurança e Confidencialidade',
      description: 'Processos auditáveis, backup seguro de dados e total confidencialidade nas informações financeiras do seu negócio.'
    }
  ];

  return (
    <section id="diferenciais" className="py-24 bg-blue-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl text-white mb-6">
            Nossos Diferenciais
          </h2>
          <p className="text-xl text-blue-100">
            O que nos torna a escolha certa para a gestão financeira da sua agência de viagens.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {differentials.map((item, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 bg-blue-800 rounded-lg mb-6">
                <item.icon className="text-white" size={28} />
              </div>
              <h3 className="text-xl text-white mb-3">
                {item.title}
              </h3>
              <p className="text-blue-100">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
