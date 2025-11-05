import { trpc } from '@/lib/trpc';
import { Link } from 'wouter';
import { ArrowLeft, Github, ExternalLink, Video, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function Projects() {
  const { data: portfolioInfo } = trpc.portfolio.getInfo.useQuery();
  const { data: projects, isLoading } = trpc.portfolio.getAllProjects.useQuery();

  const parseJsonArray = (jsonStr?: string) => {
    if (!jsonStr) return [];
    try {
      return JSON.parse(jsonStr);
    } catch {
      return [];
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Navbar studentName={portfolioInfo?.studentName || 'Portfólio ADS'} />

      {/* Hero Section */}
      <section className="pt-32 pb-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <Link href="/">
            <a className="flex items-center gap-2 text-purple-600 hover:text-purple-700 mb-8 font-medium">
              <ArrowLeft size={20} /> Voltar
            </a>
          </Link>

          <h1 className="text-5xl font-bold text-gray-900 mb-4 animate-fade-in-up">Meus Projetos</h1>
          <p className="text-xl text-gray-600 animate-fade-in-up">
            Conheça os projetos que desenvolvi durante o curso
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          {isLoading ? (
            <div className="flex justify-center items-center py-20">
              <Loader2 className="animate-spin text-purple-600" size={40} />
            </div>
          ) : projects && projects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-105 group"
                >
                  {/* Image */}
                  {project.image && (
                    <div className="relative h-48 overflow-hidden bg-gray-200">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                  )}

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">
                      {project.title}
                    </h3>

                    {project.description && (
                      <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                        {project.description}
                      </p>
                    )}

                    {/* Technologies */}
                    {project.technologies && parseJsonArray(project.technologies).length > 0 && (
                      <div className="mb-4">
                        <div className="flex flex-wrap gap-2">
                          {parseJsonArray(project.technologies)
                            .slice(0, 3)
                            .map((tech: string, idx: number) => (
                              <span
                                key={idx}
                                className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full font-medium"
                              >
                                {tech}
                              </span>
                            ))}
                        </div>
                      </div>
                    )}

                    {/* Links */}
                    <div className="flex gap-2 flex-wrap">
                      {project.githubLink && (
                        <a
                          href={project.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 px-3 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors text-sm font-medium"
                        >
                          <Github size={16} /> GitHub
                        </a>
                      )}
                      {project.demoLink && (
                        <a
                          href={project.demoLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                        >
                          <ExternalLink size={16} /> Demo
                        </a>
                      )}
                      {project.videoLink && (
                        <a
                          href={project.videoLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium"
                        >
                          <Video size={16} /> Vídeo
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-xl text-gray-600">Nenhum projeto disponível no momento</p>
              <p className="text-gray-500 mt-2">Os projetos serão adicionados em breve!</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Quer conhecer mais sobre minhas matérias?</h2>
          <Link href="/subjects">
            <a>
              <Button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3">
                Explorar Matérias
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
