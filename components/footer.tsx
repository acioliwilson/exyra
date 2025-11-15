export function Footer() {
  return (
    <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-gray-800">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-lg flex items-center justify-center">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="w-5 h-5"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            <span className="text-xl font-bold">
              <span className="text-white">Exyra</span>
              <span className="text-cyan-400">Labs</span>
            </span>
          </div>

          <div className="text-gray-400 text-sm text-center md:text-left">
            © {new Date().getFullYear()} ExyraLabs. Todos os direitos reservados.
          </div>

          <div className="flex items-center gap-6">
            <a
              href="mailto:contato@exyralabs.com"
              className="text-gray-400 hover:text-cyan-400 transition-colors text-sm"
            >
              contato@exyralabs.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
