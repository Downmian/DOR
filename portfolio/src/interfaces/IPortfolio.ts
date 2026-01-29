export interface Project {
  title: string;
  description: string;
  link: string;
}

export interface Skill {
  name: string;
  logo: string; // Clase de PrimeIcons (ej: pi-database)
  description: string;
  level: number; // Porcentaje 0-100
}