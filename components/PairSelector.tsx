
import React from 'react';
import { CurrencyPair, Timeframe } from '../types';
import { CURRENCY_PAIRS, TIMEFRAMES } from '../constants';

interface PairSelectorProps {
  selectedPair: CurrencyPair;
  setSelectedPair: (pair: CurrencyPair) => void;
  selectedTimeframe: Timeframe;
  setSelectedTimeframe: (timeframe: Timeframe) => void;
  onAnalyze: () => void;
  isLoading: boolean;
}

const BrainCircuitIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M12 5a3 3 0 1 0-5.993.142" /><path d="M18 5a3 3 0 1 0-5.993.142" /><path d="M12 12a3 3 0 1 0-5.993.142" /><path d="M18 12a3 3 0 1 0-5.993.142" /><path d="M12 19a3 3 0 1 0-5.993.142" /><path d="M18 19a3 3 0 1 0-5.993.142" /><path d="M12 5v7" /><path d="M12 12v7" /><path d="m15.5 6.5-3 4-3-4" /><path d="m15.5 13.5-3 4-3-4" />
  </svg>
);

const PairSelector: React.FC<PairSelectorProps> = ({
  selectedPair,
  setSelectedPair,
  selectedTimeframe,
  setSelectedTimeframe,
  onAnalyze,
  isLoading,
}) => {
  return (
    <div className="bg-gray-800 p-4 rounded-lg shadow-lg">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
        <div>
          <label htmlFor="currency-pair" className="block text-sm font-medium text-gray-300 mb-1">
            Currency Pair
          </label>
          <select
            id="currency-pair"
            value={selectedPair}
            onChange={(e) => setSelectedPair(e.target.value as CurrencyPair)}
            className="w-full bg-gray-700 border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-white"
            disabled={isLoading}
          >
            {CURRENCY_PAIRS.map((pair) => (
              <option key={pair} value={pair}>
                {pair}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="timeframe" className="block text-sm font-medium text-gray-300 mb-1">
            Timeframe
          </label>
          <select
            id="timeframe"
            value={selectedTimeframe}
            onChange={(e) => setSelectedTimeframe(e.target.value as Timeframe)}
            className="w-full bg-gray-700 border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-white"
            disabled={isLoading}
          >
            {TIMEFRAMES.map((tf) => (
              <option key={tf} value={tf}>
                {tf}
              </option>
            ))}
          </select>
        </div>
        <button
          onClick={onAnalyze}
          disabled={isLoading}
          className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white font-bold py-2 px-4 rounded-md hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-not-allowed transition-all duration-200"
        >
          {isLoading ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              Analyzing...
            </>
          ) : (
            <>
              <BrainCircuitIcon className="h-5 w-5" />
              Analyze
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default PairSelector;
