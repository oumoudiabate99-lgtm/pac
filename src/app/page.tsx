'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { FILIERES } from '@/lib/data';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { ChevronRight, Code, Briefcase, Palette, Languages, GraduationCap, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Filiere } from '@/lib/types';

const iconMap: Record<string, any> = {
  Code: Code,
  Briefcase: Briefcase,
  Palette: Palette,
  Languages: Languages,
};

const STORAGE_KEY = 'classchange_filieres';

export default function Home() {
  const [filieres, setFilieres] = useState<Filiere[]>(FILIERES);
  const [isLoaded, setIsLoaded] = useState(false);
  
  // État pour gérer le formulaire et le modal
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newFiliere, setNewFiliere] = useState({
    name: '',
    description: '',
  });

  // 1. Charger les données du localStorage au montage du composant
  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      try {
        setFilieres(JSON.parse(savedData));
      } catch (e) {
        console.error("Erreur lors de la lecture du localStorage", e);
      }
    }
    setIsLoaded(true);
  }, []);

  // 2. Sauvegarder dans le localStorage à chaque fois que 'filieres' change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(filieres));
    }
  }, [filieres, isLoaded]);

  const handleAddFiliere = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFiliere.name) return;

    const id = newFiliere.name.toLowerCase().replace(/\s+/g, '-');
    
    const filiereToAdd: Filiere = {
      id: `${id}-${Math.random().toString(36).substring(2, 5)}`,
      name: newFiliere.name,
      description: newFiliere.description || 'Aucune description fournie.',
      icon: 'Code',
    };

    setFilieres([...filieres, filiereToAdd]);
    setIsDialogOpen(false);
    setNewFiliere({ name: '', description: '' });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 py-12 md:px-8">
        <section className="mb-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <GraduationCap className="h-8 w-8 text-primary" />
              <h1 className="text-3xl md:text-4xl font-headline font-extrabold tracking-tight text-foreground">
                Bienvenue sur ClassChange
              </h1>
            </div>
            <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
              Consultez votre emploi du temps hebdomadaire et restez informé en temps réel des modifications apportées par vos professeurs.
            </p>
          </div>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button size="lg" className="rounded-2xl shadow-xl gap-2 h-14 px-8 font-bold text-lg hover:scale-105 transition-transform">
                <Plus className="h-6 w-6" />
                Ajouter une Filière
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold">Nouvelle Filière</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleAddFiliere} className="grid gap-6 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Nom de la filière
                  </Label>
                  <Input 
                    id="name" 
                    value={newFiliere.name}
                    onChange={(e) => setNewFiliere({ ...newFiliere, name: e.target.value })}
                    placeholder="ex: Intelligence Artificielle" 
                    className="h-12"
                    required 
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="description" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Description
                  </Label>
                  <Textarea 
                    id="description" 
                    value={newFiliere.description}
                    onChange={(e) => setNewFiliere({ ...newFiliere, description: e.target.value })}
                    placeholder="Décrivez brièvement le programme..." 
                    className="min-h-[100px] resize-none"
                  />
                </div>
                <Button type="submit" className="w-full h-14 text-lg font-bold shadow-lg mt-2">
                  Créer la filière
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </section>

        <section>
          <h2 className="text-xl font-headline font-bold mb-6 text-primary flex items-center gap-2 border-b border-primary/10 pb-2">
            Sélectionnez votre Filière
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filieres.map((filiere) => {
              const IconComp = iconMap[filiere.icon] || Code;
              return (
                <Link key={filiere.id} href={`/programme/${filiere.id}`} className="group">
                  <Card className="h-full transition-all duration-300 group-hover:shadow-lg group-hover:-translate-y-1 border-2 border-transparent hover:border-primary/20">
                    <CardHeader>
                      <div className="w-12 h-12 rounded-xl bg-primary/5 text-primary flex items-center justify-center mb-4 transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                        <IconComp className="h-6 w-6" />
                      </div>
                      <CardTitle className="font-headline font-bold text-xl group-hover:text-primary transition-colors">
                        {filiere.name}
                      </CardTitle>
                      <CardDescription className="text-sm line-clamp-2 mt-2">
                        {filiere.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="flex items-center justify-between text-primary font-semibold text-sm">
                      Voir le programme
                      <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="mt-20 p-8 rounded-3xl bg-secondary/30 border border-border flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-lg">
            <h3 className="text-2xl font-headline font-bold mb-3">Besoin d'aide ?</h3>
            <p className="text-muted-foreground">
              Si vous ne trouvez pas votre filière ou si vous constatez une erreur dans votre emploi du temps, veuillez contacter le secrétariat pédagogique.
            </p>
          </div>
          <button className="bg-primary text-primary-foreground px-8 py-3 rounded-xl font-bold hover:bg-primary/90 transition-all shadow-sm">
            Contacter le support
          </button>
        </section>
      </main>
    </div>
  );
}
