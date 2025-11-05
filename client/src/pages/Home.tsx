import { trpc } from '@/lib/trpc';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import { ArrowRight, Code2, Zap, Rocket } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function Home() {
  const { data: portfolioInfo } = trpc.portfolio.getInfo.useQuery();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Navbar studentName={portfolioInfo?.studentName || 'Portfólio ADS'} />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="animate-fade-in-up">
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Olá! Sou{' '}
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-green-500 bg-clip-text text-transparent">
                  {portfolioInfo?.studentName || 'Desenvolvedor'}
                </span>
              </h1>

              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Estudante de <span className="font-semibold">Análise e Desenvolvimento de Sistemas</span> apaixonado por
                tecnologia, inovação e desenvolvimento de software de qualidade.
              </p>

              {portfolioInfo?.inspirationalQuote && (
                <blockquote className="border-l-4 border-purple-600 pl-4 mb-8 italic text-gray-700">
                  "{portfolioInfo.inspirationalQuote}"
                </blockquote>
              )}

              <div className="flex gap-4 mb-12">
                <Link href="/subjects">
                  <a>
                    <Button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-6 text-lg">
                      Explorar Matérias <ArrowRight className="ml-2" size={20} />
                    </Button>
                  </a>
                </Link>
                <Link href="/about">
                  <a>
                    <Button variant="outline" className="px-8 py-6 text-lg">
                      Sobre Mim
                    </Button>
                  </a>
                </Link>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-white rounded-lg p-4 border border-gray-200">
                  <div className="text-3xl font-bold text-purple-600">13</div>
                  <div className="text-sm text-gray-600">Matérias em 2025</div>
                </div>
                <div className="bg-white rounded-lg p-4 border border-gray-200">
                  <div className="text-3xl font-bold text-blue-600">∞</div>
                  <div className="text-sm text-gray-600">Conhecimento</div>
                </div>
                <div className="bg-white rounded-lg p-4 border border-gray-200">
                  <div className="text-3xl font-bold text-green-600">100%</div>
                  <div className="text-sm text-gray-600">Dedicação</div>
                </div>
              </div>
            </div>

            {/* Right Image/Illustration */}
            <div className="animate-slide-in-right hidden md:flex justify-center">
              <div className="relative w-80 h-80">
                {/* Gradient Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-400 via-pink-400 to-blue-400 rounded-3xl blur-3xl opacity-30 animate-float"></div>

                {/* Card */}
                <div className="relative bg-white rounded-3xl p-8 shadow-2xl border border-gray-100">
                  <div className="space-y-6">
                    <div className="flex items-center gap-3">
                      <Code2 className="text-purple-600" size={32} />
                      <div>
                        <div className="font-bold text-gray-900">Desenvolvimento</div>
                        <div className="text-sm text-gray-600">Full-Stack</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Zap className="text-amber-500" size={32} />
                      <div>
                        <div className="font-bold text-gray-900">Tecnologias</div>
                        <div className="text-sm text-gray-600">Modernas</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Rocket className="text-blue-600" size={32} />
                      <div>
                        <div className="font-bold text-gray-900">Inovação</div>
                        <div className="text-sm text-gray-600">Contínua</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <h2 className="section-title text-center">O que você encontrará aqui</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: '📚',
                title: 'Matérias Cursadas',
                description: 'Explore todas as disciplinas de 2024 e 2025 com detalhes sobre conteúdo, projetos e tecnologias.',
              },
              {
                icon: '💻',
                title: 'Projetos Práticos',
                description: 'Conheça os projetos que desenvolvi durante o curso com links para código e demonstrações.',
              },
              {
                icon: '🎯',
                title: 'Competências',
                description: 'Descubra as habilidades e competências que adquiri em cada disciplina.',
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-8 border border-gray-200 hover:shadow-lg transition-all duration-300"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-purple-600 to-blue-600">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Pronto para explorar?</h2>
          <p className="text-xl text-purple-100 mb-8">
            Navegue pelo meu portfólio e conheça minha jornada acadêmica e profissional.
          </p>
          <Link href="/subjects">
            <a>
              <Button className="bg-white hover:bg-gray-100 text-purple-600 px-8 py-6 text-lg font-semibold">
                Começar Exploração <ArrowRight className="ml-2" size={20} />
              </Button>
            </a>
          </Link>
        </div>
      </section>

      <Footer
        linkedinUrl={portfolioInfo?.linkedinUrl || undefined}
        githubUrl={portfolioInfo?.githubUrl || undefined}
        email={portfolioInfo?.studentEmail || undefined}
      />
    </div>
  );
}
