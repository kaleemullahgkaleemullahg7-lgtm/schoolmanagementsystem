
import React, { useState, useCallback } from 'react';
import { editImageWithGemini } from './services/geminiService';
import { AppState, AppStatus } from './types';
import Header from './components/Header';
import ImageUpload from './components/ImageUpload';
import PromptInput from './components/PromptInput';
import ImageDisplay from './components/ImageDisplay';
import ActionButton from './components/ActionButton';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>({
    status: AppStatus.IDLE,
    originalImage: null,
    editedImage: null,
    prompt: '',
    error: null,
  });

  const handleImageUpload = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setAppState(prevState => ({
        ...prevState,
        originalImage: {
          file: file,
          dataUrl: reader.result as string,
        },
        editedImage: null, // Reset edited image on new upload
        status: AppStatus.IDLE,
        error: null,
      }));
    };
    reader.readAsDataURL(file);
  };

  const handlePromptChange = (newPrompt: string) => {
    setAppState(prevState => ({ ...prevState, prompt: newPrompt }));
  };

  const handleSubmit = useCallback(async () => {
    if (!appState.originalImage || !appState.prompt) {
      setAppState(prevState => ({ ...prevState, error: 'Please upload an image and provide an editing prompt.' }));
      return;
    }

    setAppState(prevState => ({
      ...prevState,
      status: AppStatus.LOADING,
      error: null,
      editedImage: null,
    }));

    try {
      const { dataUrl, file } = appState.originalImage;
      const base64Data = dataUrl.split(',')[1];
      const editedBase64 = await editImageWithGemini(base64Data, file.type, appState.prompt);
      
      setAppState(prevState => ({
        ...prevState,
        status: AppStatus.SUCCESS,
        editedImage: `data:${file.type};base64,${editedBase64}`,
      }));
    } catch (err) {
      console.error(err);
      setAppState(prevState => ({
        ...prevState,
        status: AppStatus.ERROR,
        error: err instanceof Error ? err.message : 'An unknown error occurred during image generation.',
      }));
    }
  }, [appState.originalImage, appState.prompt]);

  const handleReset = () => {
    setAppState({
      status: AppStatus.IDLE,
      originalImage: null,
      editedImage: null,
      prompt: '',
      error: null,
    });
  };
  
  const handleDownload = () => {
    if (!appState.editedImage || !appState.originalImage) return;

    const link = document.createElement('a');
    link.href = appState.editedImage;

    const originalFile = appState.originalImage.file;
    const nameWithoutExtension = originalFile.name.substring(0, originalFile.name.lastIndexOf('.')) || originalFile.name;
    const extension = originalFile.type.split('/')[1] || 'png';
    link.download = `${nameWithoutExtension}-edited.${extension}`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const isSubmitDisabled = appState.status === AppStatus.LOADING || !appState.originalImage || !appState.prompt;

  return (
    <div className="min-h-screen flex flex-col bg-base-100 font-sans">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
          {/* Controls Column */}
          <div className="lg:col-span-4 flex flex-col space-y-6 bg-base-200 p-6 rounded-2xl shadow-lg h-fit lg:sticky lg:top-8">
            <h2 className="text-2xl font-bold text-text-primary border-b-2 border-brand-primary pb-2">1. Upload & Describe</h2>
            <ImageUpload onImageUpload={handleImageUpload} originalImage={appState.originalImage?.dataUrl ?? null} />
            <PromptInput
              prompt={appState.prompt}
              onPromptChange={handlePromptChange}
              isDisabled={!appState.originalImage}
            />
             {appState.error && <p className="text-red-400 text-sm mt-2">{appState.error}</p>}
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <ActionButton
                onClick={handleSubmit}
                isDisabled={isSubmitDisabled}
                isLoading={appState.status === AppStatus.LOADING}
                text="Generate"
                loadingText="Generating..."
              />
              <button
                  onClick={handleReset}
                  className="w-full text-center py-3 px-4 border border-base-300 rounded-lg text-text-secondary hover:bg-base-300 transition-colors duration-200 disabled:opacity-50"
                  disabled={appState.status === AppStatus.LOADING}
                >
                  Reset
              </button>
            </div>
          </div>

          {/* Display Column */}
          <div className="lg:col-span-8">
             <h2 className="text-2xl font-bold text-text-primary border-b-2 border-brand-secondary pb-2 mb-6">2. View Result</h2>
            <ImageDisplay
              originalImage={appState.originalImage?.dataUrl}
              editedImage={appState.editedImage}
              status={appState.status}
              onDownload={handleDownload}
            />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
