export interface Book {
  id: number;
  title: string;
  author: string;
  genre: string;
  year: number;
  pages: number;
  difficulty: "Light" | "Moderate" | "Demanding";
  description: string;
}
