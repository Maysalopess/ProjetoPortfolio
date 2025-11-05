import { trpc } from '@/lib/trpc';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Award, Target, BookOpen } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function About() {
  const { data: portfolioInfo } = trpc.portfolio.getInfo.useQuery();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Navbar studentName={portfolioInfo?.studentName || 'Portfólio ADS'} />

      {/* Hero Section */}
      <section className="pt-32 pb-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <Link href="/">
            <a className="flex items-center gap-2 text-purple-600 hover:text-purple-700 mb-8 font-medium">
              <ArrowLeft size={20} /> Voltar
            </a>
          </Link>

          <h1 className="text-5xl font-bold text-gray-900 mb-4 animate-fade-in-up">Sobre Mim</h1>
          <p className="text-xl text-gray-600 animate-fade-in-up">
            Conheça minha trajetória acadêmica, interesses e objetivos profissionais
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* About Me Card */}
            <div className="md:col-span-2 bg-white rounded-lg border border-gray-200 p-8 shadow-sm hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-6">
                <BookOpen className="text-blue-600" size={28} />
                <h2 className="text-2xl font-bold text-gray-900">Quem Sou</h2>
              </div>

              {portfolioInfo?.aboutMe ? (
                <p className="text-gray-700 leading-relaxed text-lg">
                  {portfolioInfo.aboutMe}
                </p>
              ) : (
                <p className="text-gray-600 italic">Informações pessoais não disponíveis</p>
              )}
            </div>

            {/* Quick Info */}
            <div className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg p-8 text-white">
              <h3 className="text-xl font-bold mb-6">Informações</h3>
              <div className="space-y-4">
                {portfolioInfo?.studentEmail && (
                  <div>
                    <div className="text-sm opacity-80">Email</div>
                    <a
                      href={`mailto:${portfolioInfo.studentEmail}`}
                      className="font-medium hover:underline break-all"
                    >
                      {portfolioInfo.studentEmail}
                    </a>
                  </div>
                )}
                {portfolioInfo?.studentPhone && (
                  <div>
                    <div className="text-sm opacity-80">Telefone</div>
                    <a href={`tel:${portfolioInfo.studentPhone}`} className="font-medium hover:underline">
                      {portfolioInfo.studentPhone}
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Academic Trajectory */}
          <div className="bg-white rounded-lg border border-gray-200 p-8 shadow-sm hover:shadow-lg transition-shadow mb-8">
            <div className="flex items-center gap-3 mb-6">
              <Award className="text-green-600" size={28} />
              <h2 className="text-2xl font-bold text-gray-900">Trajetória Acadêmica</h2>
            </div>

            {portfolioInfo?.academicTrajectory ? (
              <p className="text-gray-700 leading-relaxed text-lg">
                {portfolioInfo.academicTrajectory}
              </p>
            ) : (
              <p className="text-gray-600 italic">Trajetória acadêmica não disponível</p>
            )}
          </div>

          {/* Professional Objectives */}
          <div className="bg-white rounded-lg border border-gray-200 p-8 shadow-sm hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-3 mb-6">
              <Target className="text-purple-600" size={28} />
              <h2 className="text-2xl font-bold text-gray-900">Objetivos Profissionais</h2>
            </div>

            {portfolioInfo?.professionalObjectives ? (
              <p className="text-gray-700 leading-relaxed text-lg">
                {portfolioInfo.professionalObjectives}
              </p>
            ) : (
              <p className="text-gray-600 italic">Objetivos profissionais não disponíveis</p>
            )}
          </div>

          {/* CTA Section */}
          <div className="mt-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 text-white text-center">
            <h3 className="text-2xl font-bold mb-4">Quer saber mais sobre meus projetos?</h3>
            <p className="text-blue-100 mb-6">Explore as matérias que cursei e os projetos que desenvolvi.</p>
            <div className="flex gap-4 justify-center">
              <Link href="/subjects">
                <a>
                  <Button className="bg-white hover:bg-gray-100 text-blue-600 px-8 py-3 font-semibold">
                    Ver Matérias
                  </Button>
                </a>
              </Link>
              <Link href="/projects">
                <a>
                  <Button variant="outline" className="border-white text-white hover:bg-white/20 px-8 py-3 font-semibold">
                    Ver Projetos
                  </Button>
                </a>
              </Link>
            </div>
          </div>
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
