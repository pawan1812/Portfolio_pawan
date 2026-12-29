export type Achievement = {
  id: string;
  event: string;
  award: string;
  year?: string;
  description: string;
};

export const achievements: Achievement[] = [
  {
    id: "promptathon-2026",
    event: "Promptathon 2026",
    award: "3rd Prize",
    year: "2026",
    description:
      "Recognized for prompt engineering and Generative AI problem solving.",
  },
  {
    id: "code-league-1",
    event: "CODE LEAGUE 1.0",
    award: "Jury Special Recognition Award",
    description: "Recognition at an inter-college hackathon.",
  },
];
