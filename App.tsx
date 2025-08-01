
import React from 'react';
import ChatInterface from './components/ChatInterface';
import { BotIcon } from './components/IconComponents';

const App: React.FC = () => {
  return (
    <div className="flex flex-col h-screen antialiased text-gray-800 dark:text-gray-200">
      <header className="bg-white dark:bg-gray-800 shadow-md p-4 flex items-center gap-4">
          <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
            <BotIcon className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Life Coach Bot</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">Your personal guide to clarity, based on The Coaching Habit.</p>
          </div>
      </header>
      <ChatInterface />
    </div>
  );
};

export default App;
