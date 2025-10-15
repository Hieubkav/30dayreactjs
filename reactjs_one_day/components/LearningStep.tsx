
import React, { useState } from 'react';
import type { LearningStep, Flashcard } from '../types';
import { 
  generateActiveRecallQuestions, 
  generateMiniPractice, 
  evaluateFeynmanExplanation,
  generateFlashcards 
} from '../services/geminiService';

interface LearningStepProps {
  step: LearningStep;
  topicContent: string;
  isCurrent: boolean;
  onComplete: () => void;
  notes: string;
  setNotes: (notes: string) => void;
  flashcards: Flashcard[];
  setFlashcards: (flashcards: Flashcard[]) => void;
}

const LoadingSpinner: React.FC = () => (
    <div className="flex items-center justify-center space-x-2">
        <div className="w-2 h-2 rounded-full bg-primary animate-pulse [animation-delay:-0.3s]"></div>
        <div className="w-2 h-2 rounded-full bg-primary animate-pulse [animation-delay:-0.15s]"></div>
        <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
    </div>
);


const LearningStepComponent: React.FC<LearningStepProps> = ({ step, topicContent, isCurrent, onComplete, notes, setNotes, flashcards, setFlashcards }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [aiContent, setAiContent] = useState<string | { problem: string, solution: string } | null>(null);
  const [feynmanInput, setFeynmanInput] = useState('');
  
  const handleAiAction = async () => {
    setIsLoading(true);
    setAiContent(null);
    switch(step.step) {
      case 2:
        setAiContent(await generateActiveRecallQuestions(topicContent));
        break;
      case 3:
        setAiContent(await generateMiniPractice(topicContent));
        break;
      case 4:
        if (feynmanInput.trim()) {
            setAiContent(await evaluateFeynmanExplanation(topicContent, feynmanInput));
        }
        break;
      case 5:
        const newFlashcards = await generateFlashcards(topicContent);
        setFlashcards(newFlashcards);
        break;
    }
    setIsLoading(false);
  };
  
  const renderContent = () => {
    switch (step.step) {
      case 1:
        return <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: topicContent }} />;
      case 2:
        return (
          <div>
            <p className="mb-4 text-text-secondary">Cố gắng nhớ lại các khái niệm chính từ Bước 1 mà không cần nhìn lại. Viết chúng xuống đây. Sau đó, sử dụng AI để tạo câu hỏi để kiểm tra kiến thức của bạn.</p>
            <textarea className="w-full h-32 p-2 border rounded-md" placeholder="Viết những gì bạn nhớ..."></textarea>
            <button onClick={handleAiAction} disabled={isLoading} className="mt-2 px-4 py-2 bg-secondary text-white rounded-md hover:bg-green-600 disabled:bg-gray-400 flex items-center justify-center min-w-[150px]">
              {isLoading ? <LoadingSpinner /> : 'Tạo câu hỏi với AI'}
            </button>
            {aiContent && typeof aiContent === 'string' && <pre className="mt-4 p-4 bg-gray-100 rounded whitespace-pre-wrap font-sans">{aiContent}</pre>}
          </div>
        );
      case 3:
        return (
          <div>
            <p className="mb-4 text-text-secondary">Áp dụng kiến thức của bạn vào một bài thực hành nhỏ. Bạn có thể thử tự tạo ví dụ hoặc nhờ AI tạo một bài tập cho bạn.</p>
             <button onClick={handleAiAction} disabled={isLoading} className="mt-2 px-4 py-2 bg-secondary text-white rounded-md hover:bg-green-600 disabled:bg-gray-400 flex items-center justify-center min-w-[180px]">
              {isLoading ? <LoadingSpinner /> : 'Tạo bài thực hành với AI'}
            </button>
            {aiContent && typeof aiContent === 'object' && 'problem' in aiContent && (
              <div className="mt-4 p-4 bg-gray-100 rounded">
                <h4 className="font-bold">Bài tập:</h4>
                <p className="mb-2">{aiContent.problem}</p>
                <h4 className="font-bold">Giải pháp:</h4>
                <pre className="bg-gray-800 text-white p-2 rounded whitespace-pre-wrap font-mono text-sm"><code>{aiContent.solution}</code></pre>
              </div>
            )}
          </div>
        );
      case 4:
        return (
          <div>
            <p className="mb-4 text-text-secondary">Giải thích khái niệm bằng những từ ngữ đơn giản nhất của riêng bạn, như thể bạn đang dạy cho một người mới bắt đầu. Sau đó, nhận phản hồi từ AI.</p>
            <textarea value={feynmanInput} onChange={(e) => setFeynmanInput(e.target.value)} className="w-full h-32 p-2 border rounded-md" placeholder="Giải thích khái niệm ở đây..."></textarea>
            <button onClick={handleAiAction} disabled={isLoading || !feynmanInput.trim()} className="mt-2 px-4 py-2 bg-secondary text-white rounded-md hover:bg-green-600 disabled:bg-gray-400 flex items-center justify-center min-w-[170px]">
              {isLoading ? <LoadingSpinner /> : 'Nhận phản hồi với AI'}
            </button>
            {aiContent && typeof aiContent === 'string' && <pre className="mt-4 p-4 bg-gray-100 rounded whitespace-pre-wrap font-sans">{aiContent}</pre>}
          </div>
        );
      case 5:
        return (
          <div>
            <p className="mb-4 text-text-secondary">Tạo các flashcard hoặc ghi chú nhanh về những điểm quan trọng nhất để ôn tập sau này. Bạn có thể tạo thủ công hoặc dùng AI.</p>
            <textarea value={notes} onChange={(e) => setNotes(e.target.value)} className="w-full h-32 p-2 border rounded-md" placeholder="Ghi chú của bạn..."></textarea>
            <button onClick={handleAiAction} disabled={isLoading} className="mt-4 px-4 py-2 bg-secondary text-white rounded-md hover:bg-green-600 disabled:bg-gray-400 flex items-center justify-center min-w-[160px]">
              {isLoading ? <LoadingSpinner /> : 'Tạo Flashcards với AI'}
            </button>
             {flashcards.length > 0 && (
                <div className="mt-4 space-y-2">
                    <h4 className="font-bold">Flashcards đã tạo:</h4>
                    {flashcards.map((fc, index) => (
                        <details key={index} className="p-2 border rounded-md bg-gray-50">
                            <summary className="cursor-pointer font-semibold">{fc.front}</summary>
                            <p className="mt-2">{fc.back}</p>
                        </details>
                    ))}
                </div>
            )}
          </div>
        );
      case 6:
        return (
          <div>
            <p className="mb-4 text-text-secondary">Nhanh chóng xem lại các ghi chú và flashcard bạn đã tạo. Điều này giúp củng cố trí nhớ dài hạn.</p>
            {notes && (
                <div className="mb-4 p-4 bg-yellow-100 rounded">
                    <h4 className="font-bold mb-2">Ghi chú của bạn:</h4>
                    <p className="whitespace-pre-wrap font-sans">{notes}</p>
                </div>
            )}
            {flashcards.length > 0 && (
                <div className="space-y-2">
                    <h4 className="font-bold">Flashcards của bạn:</h4>
                    {flashcards.map((fc, index) => (
                        <details key={index} className="p-2 border rounded-md bg-blue-50">
                            <summary className="cursor-pointer font-semibold">{fc.front}</summary>
                            <p className="mt-2">{fc.back}</p>
                        </details>
                    ))}
                </div>
            )}
            {!notes && flashcards.length === 0 && <p>Bạn chưa tạo ghi chú hay flashcard nào.</p>}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className={`p-6 rounded-lg transition-all duration-300 ${isCurrent ? 'bg-card-bg shadow-lg' : 'bg-gray-50'}`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-4">
          <div className={`flex items-center justify-center w-12 h-12 rounded-full ${isCurrent ? 'bg-primary text-white' : 'bg-gray-200 text-text-secondary'}`}>
            <step.icon className="w-6 h-6" />
          </div>
          <div>
            <h3 className={`text-xl font-bold ${isCurrent ? 'text-primary' : 'text-text-primary'}`}>{step.step}. {step.title}</h3>
            <p className="text-sm text-text-secondary">{step.duration} | {step.goal}</p>
          </div>
        </div>
        {isCurrent && <button onClick={onComplete} className="px-4 py-2 bg-primary text-white rounded-md hover:bg-indigo-700">Hoàn thành</button>}
      </div>
      {isCurrent && (
        <div className="border-t border-gray-200 mt-4 pt-4">
          {renderContent()}
        </div>
      )}
    </div>
  );
};

export default LearningStepComponent;
