'use client'

import { Button } from '@/components/ui/button'
import { Check } from 'lucide-react'

const plans = [
  {
    name: 'Básico',
    price: '297',
    description: 'Ideal para começar',
    features: [
      'Chatbot WhatsApp básico',
      'Até 500 mensagens/mês',
      'Suporte por email',
      'Implementação em 3 dias',
    ],
    popular: false,
  },
  {
    name: 'Profissional',
    price: '597',
    description: 'Mais vendas e automação',
    features: [
      'Chatbot WhatsApp avançado',
      'Até 2000 mensagens/mês',
      'Landing Page personalizada',
      'Integrações com CRM',
      'Suporte prioritário',
      'Implementação em 2 dias',
    ],
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 'Sob consulta',
    description: 'Solução completa',
    features: [
      'Chatbots ilimitados',
      'Mensagens ilimitadas',
      'Múltiplas Landing Pages',
      'Integrações personalizadas',
      'Suporte dedicado 24/7',
      'Implementação em 1 dia',
    ],
    popular: false,
  },
]

export function Pricing() {
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(
      'Olá! Gostaria de solicitar um orçamento para automação WhatsApp.'
    )
    window.open(`https://wa.me/5511999999999?text=${message}`, '_blank')
  }

  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-orange-950/10 to-transparent" />

      <div className="container mx-auto relative">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 animate-fade-in-up">
            Planos e Preços
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Escolha o plano ideal para o seu negócio
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative p-8 rounded-2xl border transition-all duration-300 animate-fade-in-up hover:scale-105 ${
                plan.popular
                  ? 'bg-gradient-to-br from-cyan-950/50 to-gray-900/50 border-cyan-500 shadow-xl shadow-cyan-500/20 scale-105'
                  : 'bg-gradient-to-br from-gray-900/50 to-gray-900/30 border-gray-800 hover:border-gray-700'
              }`}
              style={{ animationDelay: `${0.2 + index * 0.1}s` }}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-cyan-500 to-cyan-600 rounded-full text-white text-sm font-semibold animate-pulse">
                  Mais Popular
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-gray-400 mb-4">{plan.description}</p>
                <div className="flex items-baseline justify-center gap-1">
                  {plan.price !== 'Sob consulta' && (
                    <span className="text-gray-400 text-lg">R$</span>
                  )}
                  <span
                    className={`text-5xl font-bold ${
                      plan.popular ? 'text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-cyan-600' : 'text-white'
                    }`}
                  >
                    {plan.price}
                  </span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                onClick={handleWhatsAppClick}
                className={`w-full py-6 text-lg font-semibold rounded-lg transition-all hover:scale-105 ${
                  plan.popular
                    ? 'bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700 text-white shadow-lg shadow-cyan-500/30'
                    : 'bg-gray-800 hover:bg-gray-700 text-white'
                }`}
              >
                Solicitar Orçamento
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
