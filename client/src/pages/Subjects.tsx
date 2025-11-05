import { useState } from 'react';
import { trpc } from '@/lib/trpc';
import { Link } from 'wouter';
import { ArrowLeft, Loader2 } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SubjectCard from '@/components/SubjectCard';
import SubjectModal from '@/components/SubjectModal';

export default function Subjects() {
  const [selectedYear, setSelectedYear] = useState<2024 | 2025>(2025);
  const [selectedSubjectId, setSelectedSubjectId] = useState<number | null>(null);

  const { data: portfolioInfo } = trpc.portfolio.getInfo.useQuery();
  const { data: subjects2024, isLoading: loading2024 } = trpc.portfolio.getSubjectsByYear.useQuery({ year: 2024 });
  const { data: subjects2025, isLoading: loading2025 } = trpc.portfolio.getSubjectsByYear.useQuery({ year: 2025 });
  const { data: selectedSubject } = trpc.portfolio.getSubjectById.useQuery(
    { id: selectedSubjectId || 0 },
    { enabled: selectedSubjectId !== null }
  );

  const currentSubjects = selectedYear === 2024 ? subjects2024 : subjects2025;
  const isLoading = selectedYear === 2024 ? loading2024 : loading2025;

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

          <h1 className="text-5xl font-bold text-gray-900 mb-4 animate-fade-in-up">Matérias Cursadas</h1>
          <p className="text-xl text-gray-600 animate-fade-in-up">
            Explore todas as disciplinas que cursei em 2024 e 2025
          </p>
        </div>
      </section>

      {/* Year Selector */}
      <section className="py-8 px-4 bg-white border-b border-gray-200">
        <div className="container mx-auto max-w-6xl">
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => setSelectedYear(2024)}
              className={`px-8 py-3 rounded-lg font-semibold transition-all duration-300 ${
                selectedYear === 2024
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              📘 O que aprendi em 2024
            </button>
            <button
              onClick={() => setSelectedYear(2025)}
              className={`px-8 py-3 rounded-lg font-semibold transition-all duration-300 ${
                selectedYear === 2025
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              💻 O que aprendi em 2025
            </button>
          </div>
        </div>
      </section>

      {/* Subjects Grid */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          {isLoading ? (
            <div className="flex justify-center items-center py-20">
              <Loader2 className="animate-spin text-purple-600" size={40} />
            </div>
          ) : currentSubjects && currentSubjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {currentSubjects.map((subject) => (
                <SubjectCard
                  key={subject.id}
                  id={subject.id}
                  name={subject.name}
                  professor={subject.professor}
                  description={subject.description || undefined}
                  technologies={parseJsonArray(subject.technologies || undefined)}
                  onClick={(id) => setSelectedSubjectId(id)}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-xl text-gray-600">Nenhuma matéria encontrada para {selectedYear}</p>
            </div>
          )}
        </div>
      </section>

      {/* Subject Modal */}
      <SubjectModal
        isOpen={selectedSubjectId !== null}
        onClose={() => setSelectedSubjectId(null)}
        subject={selectedSubject || null}
      />

      <Footer
        linkedinUrl={portfolioInfo?.linkedinUrl || undefined}
        githubUrl={portfolioInfo?.githubUrl || undefined}
        email={portfolioInfo?.studentEmail || undefined}
      />
    </div>
  );
}
