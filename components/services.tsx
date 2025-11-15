import { Bot, Smartphone, Globe } from 'lucide-react'

const services = [
  {
    icon: Bot,
    title: 'Chatbots Inteligentes',
    description:
      'Atendimento automatizado 24/7 com conversas naturais. Nossos bots qualificam leads, respondem dúvidas e conduzem vendas automaticamente.',
    color: 'from-cyan-500 to-blue-600',
  },
  {
    icon: Smartphone,
    title: 'Automação WhatsApp',
    description:
      'Fluxos de mensagens automatizados que nutrem seus leads, enviam ofertas personalizadas e convertem seguidores em clientes.',
    color: 'from-orange-500 to-red-600',
  },
  {
    icon: Globe,
    title: 'Landing Pages com IA',
    description:
      'Páginas de alta conversão otimizadas com inteligência artificial. Design responsivo, carregamento rápido e focadas em resultados.',
    color: 'from-cyan-500 to-teal-600',
  },
]

export function Services() {
  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-950/10 to-transparent" />
      
      <div className="container mx-auto relative">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Nossos Serviços
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Soluções completas para automatizar e escalar suas vendas
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative p-8 bg-gradient-to-br from-gray-900/80 to-gray-900/40 border border-gray-800 rounded-2xl hover:border-cyan-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/20 overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br opacity-20 blur-2xl transition-opacity group-hover:opacity-30" 
                   style={{ background: `linear-gradient(to bottom right, var(--tw-gradient-stops))` }} />
              
              <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg`}>
                <service.icon className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
              <p className="text-gray-400 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
