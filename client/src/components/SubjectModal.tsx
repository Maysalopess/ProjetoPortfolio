import { X, BookOpen, User, Code2, Target, Link as LinkIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

interface SubjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  subject: {
    id: number;
    name: string;
    professor: string;
    description?: string | null;
    content?: string | null;
    projects?: string | null;
    technologies?: string | null;
    competencies?: string | null;
    links?: string | null;
  } | null;
}

export default function SubjectModal({ isOpen, onClose, subject }: SubjectModalProps) {
  if (!subject) return null;

  const parseJsonArray = (jsonStr?: string) => {
    if (!jsonStr) return [];
    try {
      return JSON.parse(jsonStr);
    } catch {
      return [];
    }
  };

  const technologies = parseJsonArray(subject.technologies || undefined);
  const competencies = parseJsonArray(subject.competencies || undefined);
  const links = parseJsonArray(subject.links || undefined);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl">
            <BookOpen className="text-purple-600" />
            {subject.name}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Professor */}
          <div className="flex items-start gap-3">
            <User className="text-blue-600 flex-shrink-0 mt-1" size={20} />
            <div>
              <h3 className="font-semibold text-gray-900">Professor</h3>
              <p className="text-gray-600">{subject.professor}</p>
            </div>
          </div>

          {/* Description */}
          {subject.description && (
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Descrição</h3>
              <p className="text-gray-600 leading-relaxed">{subject.description}</p>
            </div>
          )}

          {/* Content */}
          {subject.content && (
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Conteúdo Estudado</h3>
              <p className="text-gray-600 leading-relaxed">{subject.content}</p>
            </div>
          )}

          {/* Projects */}
          {subject.projects && (
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Projetos e Atividades</h3>
              <p className="text-gray-600 leading-relaxed">{subject.projects}</p>
            </div>
          )}

          {/* Technologies */}
          {technologies.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Code2 className="text-green-600" size={20} />
                <h3 className="font-semibold text-gray-900">Tecnologias Aprendidas</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {technologies.map((tech: string, idx: number) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Competencies */}
          {competencies.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Target className="text-purple-600" size={20} />
                <h3 className="font-semibold text-gray-900">Competências Desenvolvidas</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {competencies.map((comp: string, idx: number) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium"
                  >
                    {comp}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Links */}
          {links.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <LinkIcon className="text-blue-600" size={20} />
                <h3 className="font-semibold text-gray-900">Links e Recursos</h3>
              </div>
              <div className="space-y-2">
                {links.map((link: string, idx: number) => (
                  <a
                    key={idx}
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-blue-600 hover:text-blue-800 underline truncate"
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Close Button */}
          <Button
            onClick={onClose}
            className="w-full bg-gray-200 hover:bg-gray-300 text-gray-900"
          >
            Fechar
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
