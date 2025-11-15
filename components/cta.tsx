'use client'

import { Button } from '@/components/ui/button'
import { ArrowRight, Gift } from 'lucide-react'

export function CTA() {
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(
      'Olá! Quero automatizar minhas vendas com chatbot WhatsApp.'
    )
    window.open(`https://wa.me/5511999999999?text=${message}`, '_blank')
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="container mx-auto">
        <div className="relative p-12 sm:p-16 bg-gradient-to-br from-cyan-950/50 via-gray-900/50 to-orange-950/50 border border-cyan-500/30 rounded-3xl overflow-hidden hover:border-cyan-500/50 transition-all duration-500 animate-fade-in-up">
          <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }} />

          <div className="relative text-center">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6 text-balance">
              Pronto para Automatizar Suas Vendas?
            </h2>
            <p className="text-lg sm:text-xl text-gray-300 mb-10 max-w-2xl mx-auto text-pretty">
              Comece hoje mesmo e veja seus resultados crescerem com nossa automação inteligente.
              Implementação rápida em até 3 dias!
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
              <Button
                onClick={handleWhatsAppClick}
                size="lg"
                className="bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700 text-white font-semibold px-10 py-7 text-lg rounded-lg shadow-2xl shadow-cyan-500/40 transition-all hover:scale-105 w-full sm:w-auto group"
              >
                <span className="flex items-center gap-2">
                  Solicitar Orçamento Grátis
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Button>
            </div>

            <div className="flex justify-center mb-6">
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-orange-500/50 bg-orange-950/30 text-orange-400 hover:bg-orange-950/50 hover:border-orange-500 px-8 py-6 rounded-lg hover:scale-105 transition-all group"
              >
                <a
                  href="https://docs.google.com/forms/d/e/1FAIpQLSe-yER3IXdiVuHzdM8f3v0dr9V_XImT0KZ-FTVF4bEU5nJ4_Q/viewform?usp=dialog"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <Gift className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                  Receba sua Mini-Auditoria WhatsApp com 3 dicas
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
            </div>

            <p className="mt-6 text-sm text-gray-400">
              ✓ Sem compromisso ✓ Resposta em até 24h ✓ Orçamento personalizado
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
