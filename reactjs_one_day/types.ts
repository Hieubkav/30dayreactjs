
export interface Topic {
  id: string;
  title: string;
  content: string;
}

export interface LearningStep {
  step: number;
  title: string;
  duration: string;
  goal: string;
  icon: React.ComponentType<{ className?: string }>;
}

export interface Flashcard {
  front: string;
  back: string;
}
