
import React from 'react';
import { FundamentalAnalysis } from '../types';
import LoadingSpinner from './LoadingSpinner';

interface NewsFeedProps {
  data: FundamentalAnalysis | null;
  isLoading: boolean;
}

const getImpactColor = (impact: 'Positive' | 'Negative' | 'Neutral') => {
  switch (impact) {
    case 'Positive': return 'text-green-400';
    case 'Negative': return 'text-red-400';
    default: return 'text-yellow-400';
  }
};

const NewspaperIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h4M4 9h16M4 15h16M14 13h2M14 17h2M10 13h2M10 17h2"/>
    </svg>
);

const NewsFeed: React.FC<NewsFeedProps> = ({ data, isLoading }) => {
    const CardWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
        <div className="bg-gray-800 p-4 rounded-lg shadow-lg h-full flex flex-col">
            <h2 className="text-lg font-semibold text-gray-200 mb-3 border-b border-gray-700 pb-2 flex items-center gap-2">
                <NewspaperIcon className="h-5 w-5" />
                Fundamental Analysis
            </h2>
            {children}
        </div>
    );
    
    if (isLoading) {
        return <CardWrapper><div className="flex-grow flex items-center justify-center"><LoadingSpinner /></div></CardWrapper>;
    }

    if (!data || !data.news || data.news.length === 0) {
        return <CardWrapper><p className="text-gray-400 text-center flex-grow flex items-center justify-center">Economic news will be displayed here.</p></CardWrapper>;
    }

    return (
        <CardWrapper>
            <div className="space-y-4 overflow-y-auto pr-2 flex-grow">
                <p className="text-sm text-gray-400 bg-gray-900/50 p-3 rounded-md mb-4">{data.summary}</p>
                {data.news.map((item, index) => (
                    <div key={index} className="bg-gray-700/50 p-3 rounded-lg">
                        <a href={item.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-400 hover:underline">{item.title}</a>
                        <p className="text-sm text-gray-300 mt-1">{item.summary}</p>
                        <p className={`text-xs font-bold mt-2 ${getImpactColor(item.impact)}`}>Impact: {item.impact}</p>
                    </div>
                ))}
            </div>
        </CardWrapper>
    );
};

export default NewsFeed;
