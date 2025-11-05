import { BookOpen, User, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SubjectCardProps {
  id: number;
  name: string;
  professor: string;
  description?: string;
  technologies?: string[];
  onClick: (id: number) => void;
}

export default function SubjectCard({
  id,
  name,
  professor,
  description,
  technologies = [],
  onClick,
}: SubjectCardProps) {
  const techList = Array.isArray(technologies) ? technologies : [];

  return (
    <div
      className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer group"
      onClick={() => onClick(id)}
    >
      {/* Header */}
      <div className="mb-4">
        <div className="flex items-start justify-between mb-2">
          <BookOpen className="text-purple-600 group-hover:text-purple-700 transition-colors" size={24} />
        </div>
        <h3 className="text-xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors line-clamp-2">
          {name}
        </h3>
      </div>

      {/* Professor */}
      <div className="flex items-center gap-2 mb-3 text-gray-600">
        <User size={16} />
        <span className="text-sm font-medium">{professor}</span>
      </div>

      {/* Description */}
      {description && (
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {description}
        </p>
      )}

      {/* Technologies */}
      {techList.length > 0 && (
        <div className="mb-4">
          <div className="flex items-center gap-1 mb-2">
            <Zap size={14} className="text-amber-500" />
            <span className="text-xs font-semibold text-gray-700">Tecnologias</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {techList.slice(0, 3).map((tech, idx) => (
              <span
                key={idx}
                className="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded-full font-medium"
              >
                {tech}
              </span>
            ))}
            {techList.length > 3 && (
              <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full font-medium">
                +{techList.length - 3}
              </span>
            )}
          </div>
        </div>
      )}

      {/* Button */}
      <Button
        onClick={(e) => {
          e.stopPropagation();
          onClick(id);
        }}
        className="w-full mt-4 bg-purple-600 hover:bg-purple-700 text-white"
      >
        Ver Detalhes
      </Button>
    </div>
  );
}
