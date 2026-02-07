import { Header } from '@/components/Header';
import { CourseCard } from '@/components/CourseCard';
import { FILIERES, SCHEDULES } from '@/lib/data';
import { ArrowLeft, CalendarDays, Info } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { DaysOfWeek } from '@/lib/types';

interface PageProps {
  params: Promise<{ filiereId: string }>;
}

export default async function ProgrammePage({ params }: PageProps) {
  const { filiereId } = await params;
  const filiere = FILIERES.find(f => f.id === filiereId);
  
  if (!filiere) {
    notFound();
  }

  const courses = SCHEDULES.filter(s => s.filiereId === filiereId);
  const days: DaysOfWeek[] = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];

  // Group courses by day
  const coursesByDay = days.reduce((acc, day) => {
    const dayCourses = courses.filter(c => c.day === day).sort((a, b) => a.startTime.localeCompare(b.startTime));
    if (dayCourses.length > 0) {
      acc[day] = dayCourses;
    }
    return acc;
  }, {} as Record<string, typeof courses>);

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header />
      
      <main className="max-w-5xl mx-auto px-4 py-8 md:px-8">
        <div className="mb-8">
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour aux filières
          </Link>
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <CalendarDays className="h-5 w-5 text-primary" />
                <span className="text-sm font-bold text-primary uppercase tracking-widest">Programme Hebdomadaire</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-headline font-extrabold tracking-tight">
                {filiere.name}
              </h1>
            </div>
            <div className="flex items-center gap-3 p-3 bg-secondary rounded-xl border border-border">
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="text-sm font-medium">Synchronisation en temps réel active</span>
            </div>
          </div>
        </div>

        {Object.keys(coursesByDay).length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="bg-secondary p-6 rounded-full mb-6">
              <Info className="h-10 w-10 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-headline font-bold mb-2">Aucun cours programmé</h3>
            <p className="text-muted-foreground max-w-sm">
              L'emploi du temps pour cette filière n'a pas encore été publié pour la semaine en cours.
            </p>
          </div>
        ) : (
          <div className="space-y-12">
            {days.map(day => {
              const dayCourses = coursesByDay[day];
              if (!dayCourses) return null;

              return (
                <section key={day} className="relative">
                  <div className="sticky top-[4.5rem] z-30 flex items-center gap-4 mb-6 bg-background/80 backdrop-blur-sm py-2">
                    <h2 className="text-2xl font-headline font-bold text-primary">{day}</h2>
                    <div className="h-px flex-1 bg-border" />
                    <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
                      {dayCourses.length} cours
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {dayCourses.map((course) => (
                      <CourseCard key={course.id} course={course} />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </main>

      <div className="fixed bottom-0 left-0 right-0 p-4 pointer-events-none md:hidden">
        <div className="max-w-md mx-auto bg-primary text-primary-foreground p-4 rounded-2xl shadow-2xl flex items-center justify-between pointer-events-auto">
          <div className="flex items-center gap-3">
             <div className="bg-white/20 p-2 rounded-lg">
                <Info className="h-5 w-5" />
             </div>
             <div>
                <p className="text-xs font-bold uppercase opacity-80">Rappel</p>
                <p className="text-sm font-semibold">Vérifiez les badges 🔔 Modifié</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
