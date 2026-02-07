export interface Filiere {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface ProgrammeCours {
  id: string;
  filiereId: string;
  day: string;
  startTime: string;
  endTime: string;
  subject: string;
  room?: string;
  professor?: string;
  isModified: boolean;
  updateDate: string;
}

export type DaysOfWeek = 'Lundi' | 'Mardi' | 'Mercredi' | 'Jeudi' | 'Vendredi' | 'Samedi';
