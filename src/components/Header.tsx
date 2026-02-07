import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';

export const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-4 md:px-8 h-20 flex items-center justify-between">
      <Link href="/" className="flex items-center gap-4">
        <div className="flex flex-col">
          <span className="text-xl font-bold tracking-tighter text-primary leading-none">INTEC SUP</span>
          <span className="text-xs font-medium text-accent uppercase tracking-widest mt-1">ClassChange</span>
        </div>
      </Link>
      
      <div className="flex items-center gap-2 px-3 py-1.5 bg-primary/5 rounded-full border border-primary/10">
        <ShieldCheck className="h-4 w-4 text-primary" />
        <span className="text-[10px] md:text-xs font-bold text-primary uppercase tracking-tight">Portail Officiel</span>
      </div>
    </header>
  );
};