
import React from 'react';
import type { Topic } from '../types';
import { ChevronRightIcon } from './Icons';

interface SidebarProps {
  topics: Topic[];
  selectedTopicId: string | null;
  onSelectTopic: (id: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ topics, selectedTopicId, onSelectTopic }) => {
  return (
    <aside className="w-64 bg-white border-r border-gray-200 p-4 flex flex-col">
      <h1 className="text-2xl font-bold text-primary mb-6">Rapid Learning Hub</h1>
      <nav className="flex-1">
        <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Chủ đề học tập</h2>
        <ul>
          {topics.map((topic) => (
            <li key={topic.id}>
              <button
                onClick={() => onSelectTopic(topic.id)}
                className={`w-full text-left px-3 py-2 rounded-md text-base transition-colors duration-150 flex justify-between items-center ${
                  selectedTopicId === topic.id
                    ? 'bg-primary/10 text-primary font-semibold'
                    : 'text-text-primary hover:bg-gray-100'
                }`}
              >
                <span>{topic.title}</span>
                {selectedTopicId === topic.id && <ChevronRightIcon />}
              </button>
            </li>
          ))}
        </ul>
      </nav>
       <div className="mt-4 text-xs text-center text-gray-400">
        <p>Built with React, Tailwind, and Gemini API</p>
      </div>
    </aside>
  );
};

export default Sidebar;
