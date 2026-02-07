import Link from 'next/link';
import { Calendar, Bell } from 'lucide-react';

export const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-4 md:px-8 h-16 flex items-center justify-between">
      <Link href="/" className="flex items-center gap-2">
        <div className="bg-primary text-primary-foreground p-1.5 rounded-lg shadow-sm">
          <Calendar className="h-6 w-6" />
        </div>
        <span className="text-xl font-headline font-bold tracking-tight text-primary">ClassChange</span>
      </Link>
      
      <div className="flex items-center gap-4">
        <button className="relative p-2 text-muted-foreground hover:text-primary transition-colors">
          <Bell className="h-5 w-5" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-accent rounded-full border-2 border-background" />
        </button>
        <div className="hidden md:block h-8 w-px bg-border mx-2" />
        <div className="hidden md:flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center text-xs font-medium">ET</div>
          <span className="text-sm font-medium">Étudiant</span>
        </div>
      </div>
    </header>
  );
};
