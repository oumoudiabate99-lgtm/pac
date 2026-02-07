import { ProgrammeCours } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Clock, MapPin, User, Info } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CourseCardProps {
  course: ProgrammeCours;
}

export const CourseCard = ({ course }: CourseCardProps) => {
  return (
    <div className={cn(
      "group relative bg-card p-5 rounded-xl border-2 transition-all hover:shadow-md",
      course.isModified ? "border-accent/20 bg-accent/[0.02]" : "border-transparent hover:border-primary/10"
    )}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <h4 className="font-headline font-semibold text-lg leading-tight group-hover:text-primary transition-colors">
            {course.subject}
          </h4>
          <div className="flex items-center gap-2 mt-2 text-muted-foreground text-sm font-medium">
            <Clock className="h-4 w-4" />
            <span>{course.startTime} — {course.endTime}</span>
          </div>
        </div>
        
        {course.isModified && (
          <Badge variant="default" className="bg-accent text-accent-foreground flex items-center gap-1.5 px-3 py-1 animate-pulse">
            <Info className="h-3 w-3" />
            🔔 Modifié
          </Badge>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4 mt-4">
        {course.room && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 text-primary/60" />
            <span>{course.room}</span>
          </div>
        )}
        {course.professor && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <User className="h-4 w-4 text-primary/60" />
            <span>{course.professor}</span>
          </div>
        )}
      </div>

      {course.isModified && (
        <div className="mt-4 pt-4 border-t border-accent/10 text-[10px] uppercase tracking-wider text-accent font-bold">
          Mise à jour le {new Date(course.updateDate).toLocaleDateString('fr-FR')}
        </div>
      )}
    </div>
  );
};
