import {
  Atom,
  BarChart3,
  BookOpen,
  Calculator,
  Compass,
  Cpu,
  Dna,
  Feather,
  FlaskConical,
  Globe2,
  TrendingUp,
} from 'lucide-react';

export function SubjectIcon({ iconKey, className = 'w-5 h-5' }: { iconKey: string; className?: string }) {
  switch (iconKey) {
    case 'atom':
      return <Atom className={className} />;
    case 'flask':
      return <FlaskConical className={className} />;
    case 'dna':
      return <Dna className={className} />;
    case 'calculator':
      return <Calculator className={className} />;
    case 'cpu':
      return <Cpu className={className} />;
    case 'feather':
      return <Feather className={className} />;
    case 'globe':
      return <Globe2 className={className} />;
    case 'compass':
      return <Compass className={className} />;
    case 'chart':
      return <BarChart3 className={className} />;
    case 'trending':
      return <TrendingUp className={className} />;
    default:
      return <BookOpen className={className} />;
  }
}
