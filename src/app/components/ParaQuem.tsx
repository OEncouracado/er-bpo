import { CheckCircle2 } from 'lucide-react';

export function ParaQuem() {
  const problems = [
    'Dificuldade em organizar e conciliar contas a pagar e receber',
    'Falta de visibilidade sobre o fluxo de caixa e saúde financeira',
    'Tempo perdido com tarefas administrativas financeiras',
    'Dificuldade em acompanhar comissões e repasses de fornecedores',
    'Necessidade de foco no core business: vender viagens'
  ];

  return (
    <section id="para-quem" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl text-blue-900 text-center mb-6">
            Para quem é este serviço
          </h2>
          <p className="text-xl text-gray-600 text-center mb-16">
            Nosso BPO Financeiro é ideal para agências de viagens que desejam 
            profissionalizar a gestão financeira e ter mais tempo para crescer.
          </p>

          <div className="bg-gray-50 rounded-2xl p-8 lg:p-12">
            <h3 className="text-2xl text-gray-900 mb-8">
              Problemas que resolvemos:
            </h3>
            <div className="space-y-4">
              {problems.map((problem, index) => (
                <div key={index} className="flex items-start gap-4">
                  <CheckCircle2 className="text-green-600 flex-shrink-0 mt-1" size={24} />
                  <p className="text-lg text-gray-700">{problem}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
