'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Header } from '@/components/Header';
import { FILIERES } from '@/lib/data';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { ChevronRight, Code, Briefcase, Palette, Languages, GraduationCap, ArrowDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Filiere } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const iconMap: Record<string, any> = {
  Code: Code,
  Briefcase: Briefcase,
  Palette: Palette,
  Languages: Languages,
};

const STORAGE_KEY = 'classchange_filieres';

export default function Home() {
  const [filieres, setFilieres] = useState<Filiere[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-students');

  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      try {
        setFilieres(JSON.parse(savedData));
      } catch (e) {
        setFilieres(FILIERES);
      }
    } else {
      setFilieres(FILIERES);
    }
    setIsLoaded(true);
  }, []);

  const scrollToProgram = () => {
    const element = document.getElementById('programme-selection');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  if (!isLoaded) return null;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        {/* Section Hero Institutionnelle */}
        <section className="relative overflow-hidden bg-primary py-20 md:py-32">
          <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 mb-8">
              <GraduationCap className="h-5 w-5 text-accent" />
              <span className="text-white text-sm font-semibold tracking-wide">Université INTEC SUP</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-6 max-w-4xl leading-[1.1]">
              Programme académique hebdomadaire
            </h1>
            
            <p className="text-xl md:text-2xl text-blue-100/80 mb-10 max-w-2xl font-medium">
              Application officielle de l’université — <span className="text-accent italic">« Les meilleurs sont ici »</span>
            </p>

            <Button 
              onClick={scrollToProgram}
              size="lg" 
              className="bg-accent hover:bg-accent/90 text-white rounded-xl shadow-2xl h-16 px-10 font-bold text-xl transition-all hover:scale-105 active:scale-95"
            >
              Accéder au programme
            </Button>
          </div>

          {/* Image de fond / Hero Image */}
          <div className="mt-16 max-w-6xl mx-auto px-4">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10 aspect-[21/9]">
              {heroImage && (
                <Image 
                  src={heroImage.imageUrl}
                  alt={heroImage.description}
                  fill
                  className="object-cover"
                  data-ai-hint={heroImage.imageHint}
                  priority
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
            </div>
          </div>
        </section>

        {/* Section Sélection de Filière */}
        <section id="programme-selection" className="max-w-7xl mx-auto px-4 py-24 md:px-8">
          <div className="flex flex-col items-center text-center mb-16">
            <div className="w-12 h-1 bg-accent mb-4" />
            <h2 className="text-3xl font-bold text-foreground">Sélectionnez votre Filière</h2>
            <p className="text-muted-foreground mt-2">Choisissez votre cursus pour consulter l'emploi du temps à jour.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {filieres.map((filiere) => {
              const IconComp = iconMap[filiere.icon] || Code;
              return (
                <Link key={filiere.id} href={`/programme/${filiere.id}`} className="group">
                  <Card className="h-full transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-2 border-border/50 hover:border-primary/30">
                    <CardHeader>
                      <div className="w-14 h-14 rounded-2xl bg-secondary text-primary flex items-center justify-center mb-4 transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                        <IconComp className="h-7 w-7" />
                      </div>
                      <CardTitle className="font-bold text-xl group-hover:text-primary transition-colors">
                        {filiere.name}
                      </CardTitle>
                      <CardDescription className="text-sm line-clamp-2 mt-2 leading-relaxed">
                        {filiere.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="flex items-center justify-between text-primary font-bold text-sm pt-4 border-t border-border/50">
                      Consulter l'emploi du temps
                      <ChevronRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Footer Institutionnel Simple */}
        <footer className="bg-secondary/50 border-t border-border py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex flex-col items-center md:items-start text-center md:text-left">
              <span className="text-lg font-bold text-primary">INTEC SUP</span>
              <p className="text-sm text-muted-foreground mt-1 tracking-tight">« Les meilleurs sont ici »</p>
            </div>
            <div className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Université INTEC SUP. Tous droits réservés.
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}