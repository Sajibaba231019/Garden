
import React, 'react';
import { useState } from 'react';
import Header from './components/Header';
import PromptForm from './components/PromptForm';
import ImageDisplay from './components/ImageDisplay';
import { generateGardenImage, editGardenImage } from './services/geminiService';
import { ImageData } from './types';

const App: React.FC = () => {
  const [initialPrompt, setInitialPrompt] = useState<string>('A serene Japanese zen garden with a koi pond, cherry blossom trees, and moss-covered stones.');
  const [editPrompt, setEditPrompt] = useState<string>('');
  const [gardenImage, setGardenImage] = useState<ImageData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!initialPrompt.trim()) return;

    setIsLoading(true);
    setError(null);
    try {
      const imageData = await generateGardenImage(initialPrompt);
      setGardenImage(imageData);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editPrompt.trim() || !gardenImage) return;

    setIsLoading(true);
    setError(null);
    try {
      const imageData = await editGardenImage(editPrompt, gardenImage);
      setGardenImage(imageData);
      setEditPrompt('');
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-green-50/50 font-sans">
      <div className="container mx-auto px-4 py-8">
        <Header />

        <main className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          <div className="bg-white/80 backdrop-blur-sm p-6 rounded-3xl shadow-lg border border-gray-200 w-full space-y-8">
            <PromptForm
              label="1. Describe Your Dream Garden"
              prompt={initialPrompt}
              setPrompt={setInitialPrompt}
              onSubmit={handleGenerate}
              isLoading={isLoading && !gardenImage}
              placeholder="e.g., A vibrant cottage garden with climbing roses and a stone path..."
              buttonText="Generate Garden"
            />
            {gardenImage && (
              <div className="border-t-2 border-dashed border-green-200 pt-8">
                <PromptForm
                  label="2. Edit Your Garden"
                  prompt={editPrompt}
                  setPrompt={setEditPrompt}
                  onSubmit={handleEdit}
                  isLoading={isLoading && !!gardenImage}
                  placeholder="e.g., Add a retro filter, remove the bench..."
                  buttonText="Refine Image"
                />
              </div>
            )}
          </div>
          <div className="w-full lg:sticky lg:top-8">
            {error && (
              <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-lg mb-4 shadow-md" role="alert">
                <p className="font-bold">Oh no!</p>
                <p>{error}</p>
              </div>
            )}
            <ImageDisplay imageData={gardenImage} isLoading={isLoading} />
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
