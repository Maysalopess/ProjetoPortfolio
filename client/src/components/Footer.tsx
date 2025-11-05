import { Github, Linkedin, Mail, Heart } from 'lucide-react';

interface FooterProps {
  linkedinUrl?: string;
  githubUrl?: string;
  email?: string;
}

export default function Footer({
  linkedinUrl = 'https://linkedin.com',
  githubUrl = 'https://github.com',
  email = 'seu.email@example.com',
}: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white mt-20 border-t border-gray-800">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About Section */}
          <div>
            <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-green-400 bg-clip-text text-transparent">
              Portfólio ADS
            </h3>
            <p className="text-gray-400">
              Apresentando minha jornada acadêmica em Análise e Desenvolvimento de Sistemas.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Links Rápidos</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="/" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="/about" className="hover:text-white transition-colors">
                  Sobre Mim
                </a>
              </li>
              <li>
                <a href="/subjects" className="hover:text-white transition-colors">
                  Matérias
                </a>
              </li>
              <li>
                <a href="/projects" className="hover:text-white transition-colors">
                  Projetos
                </a>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Conecte-se</h4>
            <div className="flex gap-4">
              {linkedinUrl && (
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-blue-400 transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={24} />
                </a>
              )}
              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                  aria-label="GitHub"
                >
                  <Github size={24} />
                </a>
              )}
              {email && (
                <a
                  href={`mailto:${email}`}
                  className="text-gray-400 hover:text-red-400 transition-colors"
                  aria-label="Email"
                >
                  <Mail size={24} />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8">
          {/* Bottom Info */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © {currentYear} Portfólio ADS. Todos os direitos reservados.
            </p>
            <p className="text-gray-400 text-sm flex items-center gap-1">
              Feito com <Heart size={16} className="text-red-500" /> usando React + TypeScript
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
