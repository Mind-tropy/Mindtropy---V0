import React from 'react';
import { SparklesIcon } from './icons';

interface AnalysisCardProps {
  analysis: string;
  isLoading: boolean;
  onGenerate: () => void;
  isDataLoaded: boolean;
  error: string | null;
}

const AnalysisCard: React.FC<AnalysisCardProps> = ({ analysis, isLoading, onGenerate, isDataLoaded, error }) => {
  
  const renderAnalysisWithMarkdown = () => {
    if (!analysis) return null;

    const renderBold = (text: string) => {
        const parts = text.split(/\*\*(.*?)\*\*/g);
        return parts.map((part, i) =>
            i % 2 === 1 ? <strong key={i}>{part}</strong> : part
        );
    };

    const blocks = analysis.split(/(\n---\n|\n\n)/);
    
    return blocks.map((block, index) => {
        const trimmedBlock = block.trim();
        if (!trimmedBlock) return null;
        
        if (trimmedBlock === '---') {
            return <hr key={index} className="my-6 border-slate-600" />;
        }

        if (trimmedBlock.startsWith('#### ')) {
            return <h4 key={index} className="text-violet-300 font-bold block mt-5 mb-2 text-base">{renderBold(trimmedBlock.substring(5))}</h4>;
        }

        if (trimmedBlock.startsWith('### ')) {
            return <h3 key={index} className="text-cyan-300 font-bold block mt-6 mb-3 text-lg">{renderBold(trimmedBlock.substring(4))}</h3>;
        }

        if (trimmedBlock.startsWith('* ') || trimmedBlock.startsWith('- ')) {
            const listItems = trimmedBlock.split('\n').map((item, i) => (
                <li key={i} className="my-1">{renderBold(item.substring(2))}</li>
            ));
            return <ul key={index} className="list-disc list-inside space-y-1 my-3 pl-2">{listItems}</ul>;
        }

        return <p key={index} className="my-3">{renderBold(trimmedBlock)}</p>;
    });
  };

  return (
    <div className="bg-slate-800/50 ring-1 ring-slate-700 rounded-xl shadow-lg p-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
        <div className="flex items-center space-x-3">
          <SparklesIcon />
          <h2 className="text-xl font-bold text-slate-100">AI Well-being Analysis</h2>
        </div>
        <button
          onClick={onGenerate}
          disabled={isLoading || !isDataLoaded}
          className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 font-semibold text-white bg-violet-600 rounded-md shadow-md hover:bg-violet-700 disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-violet-500"
        >
          {isLoading ? 'Generating...' : 'Generate Analysis'}
        </button>
      </div>

      {error && <div className="text-red-400 bg-red-900/50 p-3 rounded-md mb-4">{error}</div>}

      <div className="prose prose-invert prose-sm max-w-none text-slate-300">
        {isLoading && (
           <div className="flex justify-center items-center h-32">
             <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-violet-400"></div>
           </div>
        )}
        {!isLoading && !analysis && (
          <p className="text-slate-400">
            Click "Generate Analysis" to get AI-powered insights and recommendations based on the well-being data below.
          </p>
        )}
        {analysis && <div>{renderAnalysisWithMarkdown()}</div>}
      </div>
    </div>
  );
};

export default AnalysisCard;