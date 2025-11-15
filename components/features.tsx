'use client'

import { MessageSquare, Zap, Target, Clock } from 'lucide-react'

const features = [
  {
    icon: MessageSquare,
    title: 'Chatbots Inteligentes',
    description: 'Atendimento automatizado 24/7 com respostas personalizadas',
  },
  {
    icon: Zap,
    title: 'Automação WhatsApp',
    description: 'Fluxos de mensagens automatizados para melhor conversão',
  },
  {
    icon: Target,
    title: 'Landing Pages com IA',
    description: 'Páginas de alta conversão otimizadas com inteligência artificial',
  },
  {
    icon: Clock,
    title: 'Entrega Rápida',
    description: 'Implementação completa em até 3 dias úteis',
  },
]

export function Features() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 animate-fade-in-up">
            O que fazemos por você
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Soluções digitais que transformam a forma como sua empresa se comunica
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-6 bg-gradient-to-br from-gray-900/50 to-gray-900/30 border border-gray-800 rounded-xl hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10 hover:scale-105 animate-fade-in-up"
              style={{ animationDelay: `${0.2 + index * 0.1}s` }}
            >
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                <feature.icon className="w-6 h-6 text-cyan-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
