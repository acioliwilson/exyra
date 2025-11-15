import { FileText, Cog, Rocket, CheckCircle } from 'lucide-react'

const steps = [
  {
    icon: FileText,
    title: 'Preencha o Formulário',
    description: 'Conte-nos sobre seu negócio e seus objetivos',
    number: '01',
  },
  {
    icon: Cog,
    title: 'Configuração Personalizada',
    description: 'Desenvolvemos sua solução sob medida',
    number: '02',
  },
  {
    icon: Rocket,
    title: 'Implementação',
    description: 'Colocamos tudo no ar em até 3 dias',
    number: '03',
  },
  {
    icon: CheckCircle,
    title: 'Suporte Contínuo',
    description: 'Acompanhamento e otimização constante',
    number: '04',
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Como Funciona
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Processo simples e transparente do início ao fim
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[60%] w-full h-0.5 bg-gradient-to-r from-cyan-500/50 to-transparent" />
              )}

              <div className="relative p-6 text-center group">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 text-7xl font-bold text-cyan-500/10 group-hover:text-cyan-500/20 transition-colors">
                  {step.number}
                </div>

                <div className="relative w-20 h-20 bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform border-2 border-cyan-500/30">
                  <step.icon className="w-8 h-8 text-cyan-400" />
                </div>

                <h3 className="text-xl font-semibold text-white mb-3">{step.title}</h3>
                <p className="text-gray-400 leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
