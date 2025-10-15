
import React, { useState, useEffect, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import LearningStepComponent from './components/LearningStep';
import { topics } from './data/content';
import { LEARNING_CYCLE_STEPS } from './constants';
import type { Topic, Flashcard } from './types';

const App: React.FC = () => {
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [notes, setNotes] = useState<{[topicId: string]: string}>({});
  const [flashcards, setFlashcards] = useState<{[topicId: string]: Flashcard[]}>({});

  useEffect(() => {
    // Select the first topic by default
    if (topics.length > 0) {
      setSelectedTopic(topics[0]);
    }
  }, []);

  const handleSelectTopic = (id: string) => {
    const topic = topics.find((t) => t.id === id);
    if (topic) {
      setSelectedTopic(topic);
      setCurrentStep(1); // Reset to first step on new topic
    }
  };

  const handleCompleteStep = () => {
    if (currentStep < LEARNING_CYCLE_STEPS.length) {
      setCurrentStep(currentStep + 1);
    } else {
      // Maybe show a "Congratulations" message
      alert("Bạn đã hoàn thành chu trình học cho chủ đề này!");
    }
  };

  const handleSetNotes = (newNotes: string) => {
    if(selectedTopic) {
      setNotes(prev => ({...prev, [selectedTopic.id]: newNotes}));
    }
  }

  const handleSetFlashcards = (newFlashcards: Flashcard[]) => {
    if(selectedTopic) {
      setFlashcards(prev => ({...prev, [selectedTopic.id]: newFlashcards}));
    }
  }

  const renderContent = () => {
    if (!selectedTopic) {
      return (
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-800">Chào mừng đến với Rapid Learning Hub</h2>
            <p className="text-gray-600 mt-2">Vui lòng chọn một chủ đề từ thanh bên để bắt đầu học.</p>
          </div>
        </div>
      );
    }
    
    return (
      <div className="p-8">
        <h2 className="text-3xl font-bold text-text-primary mb-2">Chủ đề: {selectedTopic.title}</h2>
        <p className="text-text-secondary mb-8">Thực hiện theo các bước sau để học hiệu quả.</p>
        <div className="space-y-6">
          {LEARNING_CYCLE_STEPS.map((step) => (
            <LearningStepComponent
              key={step.step}
              step={step}
              topicContent={selectedTopic.content}
              isCurrent={currentStep === step.step}
              onComplete={handleCompleteStep}
              notes={notes[selectedTopic.id] || ''}
              setNotes={handleSetNotes}
              flashcards={flashcards[selectedTopic.id] || []}
              setFlashcards={handleSetFlashcards}
            />
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="flex h-screen font-sans text-text-primary">
      <Sidebar
        topics={topics}
        selectedTopicId={selectedTopic?.id || null}
        onSelectTopic={handleSelectTopic}
      />
      <main className="flex-1 overflow-y-auto bg-light-bg">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
