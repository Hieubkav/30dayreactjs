
import type { LearningStep } from './types';
import { CoreConceptsIcon, ActiveRecallIcon, MiniPracticeIcon, FeynmanIcon, FlashcardIcon, ReviewIcon } from './components/Icons';

export const LEARNING_CYCLE_STEPS: LearningStep[] = [
  { step: 1, title: 'Học nhanh trọng tâm', duration: '5 phút', goal: 'Nắm khái niệm chính', icon: CoreConceptsIcon },
  { step: 2, title: 'Active Recall', duration: '2–3 phút', goal: 'Tự kiểm tra mức hiểu', icon: ActiveRecallIcon },
  { step: 3, title: 'Mini Practice', duration: '5–10 phút', goal: 'Áp dụng ngay vào ví dụ/code nhỏ', icon: MiniPracticeIcon },
  { step: 4, title: 'Feynman Technique', duration: '2–3 phút', goal: 'Hiểu bản chất – giải thích lại', icon: FeynmanIcon },
  { step: 5, title: 'Flashcard/Note', duration: '2 phút', goal: 'Lưu ý chính để không quên', icon: FlashcardIcon },
  { step: 6, title: 'Ôn lại ngắn', duration: '1 phút', goal: 'Spaced repetition', icon: ReviewIcon },
];
