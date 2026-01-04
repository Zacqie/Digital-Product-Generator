
import React, { useState, useCallback, useRef } from 'react';
import { generateProductIdea } from './services/geminiService';
import type { ProductIdea } from './types';
import { ProductIdeaCard } from './components/ProductIdeaCard';
import { Loader } from './components/Loader';
import { SparklesIcon } from './components/icons/SparklesIcon';
import { IdeaIcon } from './components/icons/IdeaIcon';

const categories = [
    { name: 'Productivity', prompt: 'A tool to help remote teams manage their tasks and stay synchronized.' },
    { name: 'Health & Wellness', prompt: 'An app that creates personalized meal plans based on dietary restrictions and fitness goals.' },
    { name: 'Education', prompt: 'A platform for learning a new language through interactive stories and AI conversation partners.' },
    { name: 'Entertainment', prompt: 'A social app for discovering and discussing independent films with a community of movie lovers.' },
    { name: 'FinTech', prompt: 'A simple budgeting app for students to track their spending and save money.' },
    { name: 'Social', prompt: 'A niche social network for people who love board games to find local groups and events.' },
];


const App: React.FC = () => {
  const [ideaInput, setIdeaInput] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [productIdea, setProductIdea] = useState<ProductIdea | null>(null);
  const [error, setError] = useState<string | null>(null);
  const textAreaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = useCallback(async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!ideaInput.trim() || isLoading) return;

    setIsLoading(true);
    setProductIdea(null);
    setError(null);

    try {
      const result = await generateProductIdea(ideaInput);
      setProductIdea(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [ideaInput, isLoading]);

  const handleCategoryClick = (prompt: string) => {
    setIdeaInput(prompt);
    textAreaRef.current?.focus();
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-3xl mx-auto">
        <header className="text-center mb-8 md:mb-12">
            <div className="flex justify-center items-center gap-4">
                <IdeaIcon className="w-12 h-12 text-purple-400" />
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
                    Digital Product Idea Generator
                </h1>
            </div>
          <p className="mt-4 text-lg text-gray-400 max-w-xl mx-auto">
            Transform your spark of an idea into a fully-fledged product concept with the power of AI.
          </p>
        </header>

        <main className="w-full">

        <div className="mb-6 text-center">
            <p className="text-gray-400 mb-3">Need inspiration? Start with a category:</p>
            <div className="flex flex-wrap justify-center gap-2">
                {categories.map((category) => (
                    <button
                        key={category.name}
                        onClick={() => handleCategoryClick(category.prompt)}
                        className="px-4 py-2 bg-gray-800 border border-gray-700 text-gray-300 rounded-full text-sm font-medium hover:bg-gray-700 hover:border-purple-500 transition-all duration-200"
                    >
                        {category.name}
                    </button>
                ))}
            </div>
        </div>


          <form onSubmit={handleSubmit} className="relative">
            <textarea
              ref={textAreaRef}
              value={ideaInput}
              onChange={(e) => setIdeaInput(e.target.value)}
              placeholder="e.g., An app for houseplant enthusiasts to track watering schedules..."
              className="w-full h-32 p-4 pr-32 bg-gray-800 border-2 border-gray-700 rounded-lg resize-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors duration-200 text-gray-200 placeholder-gray-500"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !ideaInput.trim()}
              className="absolute top-1/2 right-4 -translate-y-1/2 flex items-center justify-center px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-md shadow-lg hover:from-purple-600 hover:to-pink-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-pink-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
            >
              {isLoading ? (
                <>
                  <Loader small />
                  <span className="ml-2">Generating...</span>
                </>
              ) : (
                <>
                  <SparklesIcon className="w-5 h-5" />
                  <span className="ml-2">Generate</span>
                </>
              )}
            </button>
          </form>

          <div className="mt-8 md:mt-12 min-h-[300px]">
            {isLoading && (
              <div className="flex flex-col items-center justify-center text-gray-400">
                <Loader />
                <p className="mt-4 text-lg">AI is brainstorming...</p>
              </div>
            )}
            {error && (
              <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg text-center">
                <p className="font-bold">An error occurred</p>
                <p className="text-sm">{error}</p>
              </div>
            )}
            {productIdea && (
              <div className="animate-fade-in">
                 <ProductIdeaCard idea={productIdea} />
              </div>
            )}
            {!isLoading && !error && !productIdea && (
                <div className="text-center py-10 px-4 border-2 border-dashed border-gray-700 rounded-lg">
                    <h3 className="text-xl font-semibold text-gray-300">Ready to build the next big thing?</h3>
                    <p className="mt-2 text-gray-500">Enter a concept, problem, or target audience above to get started.</p>
                </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
