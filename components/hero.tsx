'use client'

import { Button } from '@/components/ui/button'
import { ArrowRight, Sparkles, Gift } from 'lucide-react'

export function Hero() {
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(
      'Olá! Gostaria de solicitar um orçamento para automação WhatsApp.'
    )
    window.open(`https://wa.me/5582996012515?text=${message}`, '_blank')
  }

  return (
    <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-cyan-950/20 via-transparent to-transparent" />
      <div className="absolute top-40 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute top-60 right-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

      <div className="container mx-auto relative">
        <div className="flex justify-center mb-8 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-950/50 border border-cyan-500/30 rounded-full text-cyan-400 text-sm backdrop-blur-sm hover:bg-cyan-950/70 transition-all duration-300 hover:scale-105">
            <Sparkles className="w-4 h-4 animate-pulse" />
            <span>Entrega em até 3 dias • Sem mensalidades</span>
          </div>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-center mb-6 leading-tight animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <span className="text-white">Transforme Seu</span>
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-cyan-600 animate-gradient">
            WhatsApp
          </span>{' '}
          <span className="text-white">em uma</span>
          <br />
          <span className="text-white">Máquina de </span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600 animate-gradient">
            Vendas Automática
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-gray-400 text-center max-w-3xl mx-auto mb-4 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          Chatbots inteligentes que atendem, qualificam e vendem para você
        </p>
        <p className="text-base sm:text-lg text-white font-semibold text-center mb-10 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <span className="text-cyan-400">24 horas por dia</span>. Implementação completa em até{' '}
          <span className="text-cyan-400">3 dias</span>.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <Button
            onClick={handleWhatsAppClick}
            size="lg"
            className="pointer bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700 text-white font-semibold px-8 py-6 text-lg rounded-lg shadow-xl shadow-cyan-500/30 transition-all hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/40 w-full sm:w-auto group"
          >
            <span className="flex items-center gap-2">
              Solicitar Orçamento
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-gray-700 text-white hover:bg-gray-800 px-8 py-6 text-lg rounded-lg w-full sm:w-auto hover:scale-105 transition-all"
          >
            <a href="#how-it-works">Ver Como Funciona</a>
          </Button>
        </div>

        <div className="flex justify-center mb-16 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
          <Button
            asChild
            variant="outline"
            className="border-orange-500/50 bg-orange-950/30 text-orange-400 hover:bg-orange-950/50 hover:border-orange-500 px-6 py-5 rounded-lg hover:scale-105 transition-all group"
          >
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSe-yER3IXdiVuHzdM8f3v0dr9V_XImT0KZ-FTVF4bEU5nJ4_Q/viewform?usp=dialog"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <Gift className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              Receba sua Mini-Auditoria WhatsApp com 3 dicas
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <div className="text-5xl sm:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-cyan-600 mb-2 hover:scale-110 transition-transform">
              3 dias
            </div>
            <div className="text-gray-400">Prazo de entrega</div>
          </div>
          <div className="text-center animate-fade-in-up" style={{ animationDelay: '0.7s' }}>
            <div className="text-5xl sm:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600 mb-2 hover:scale-110 transition-transform">
              R$ 297
            </div>
            <div className="text-gray-400">A partir de</div>
          </div>
          <div className="text-center animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
            <div className="text-5xl sm:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-cyan-600 mb-2 hover:scale-110 transition-transform">
              100%
            </div>
            <div className="text-gray-400">Digital</div>
          </div>
        </div>
      </div>
    </section>
  )
}
