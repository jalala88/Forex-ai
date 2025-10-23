
import React from 'react';
import { TechnicalAnalysis, Signal } from '../types';
import LoadingSpinner from './LoadingSpinner';

interface SignalCardProps {
  data: TechnicalAnalysis | null;
  isLoading: boolean;
}

const getSignalClasses = (signal: Signal) => {
  switch (signal) {
    case 'BUY':
      return 'bg-green-500/10 text-green-400 border-green-500/30';
    case 'SELL':
      return 'bg-red-500/10 text-red-400 border-red-500/30';
    case 'HOLD':
      return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30';
    default:
      return 'bg-gray-500/10 text-gray-400 border-gray-500/30';
  }
};

const SignalCard: React.FC<SignalCardProps> = ({ data, isLoading }) => {
  const CardWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <div className="bg-gray-800 p-4 rounded-lg shadow-lg h-full flex flex-col">
      <h2 className="text-lg font-semibold text-gray-200 mb-3 border-b border-gray-700 pb-2">AI Technical Signal</h2>
      {children}
    </div>
  );
  
  if (isLoading) {
    return <CardWrapper><div className="flex-grow flex items-center justify-center"><LoadingSpinner /></div></CardWrapper>;
  }

  if (!data) {
    return <CardWrapper><p className="text-gray-400 text-center flex-grow flex items-center justify-center">Select a pair and click Analyze to get a signal.</p></CardWrapper>;
  }

  const signalClasses = getSignalClasses(data.signal);

  return (
    <CardWrapper>
      <div className={`text-center p-4 rounded-lg border ${signalClasses} mb-4`}>
        <div className="text-5xl font-bold">{data.signal}</div>
        <div className="text-lg mt-1">Confidence: {data.confidence.toFixed(1)}%</div>
      </div>
      
      <div className="space-y-3 flex-grow">
        <p className="text-gray-300 text-sm">{data.reasoning.summary}</p>
        <div>
          <h3 className="font-semibold text-gray-200 mb-2">Indicator Signals</h3>
          <ul className="space-y-1 text-sm">
            {data.reasoning.indicators.map((indicator, index) => (
              <li key={index} className="flex justify-between items-center bg-gray-700/50 p-2 rounded">
                <span className="font-medium text-gray-300">{indicator.name}</span>
                <span className="text-gray-400">{indicator.signal}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </CardWrapper>
  );
};

export default SignalCard;
