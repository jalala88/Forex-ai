
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import PairSelector from './components/PairSelector';
import SignalCard from './components/SignalCard';
import NewsFeed from './components/NewsFeed';
import SentimentGauge from './components/SentimentGauge';
import RiskManager from './components/RiskManager';
import { CurrencyPair, Timeframe, AnalysisResult } from './types';
import { CURRENCY_PAIRS, TIMEFRAMES } from './constants';
import { fetchAnalysis } from './services/geminiService';

const App: React.FC = () => {
  const [selectedPair, setSelectedPair] = useState<CurrencyPair>(CURRENCY_PAIRS[0]);
  const [selectedTimeframe, setSelectedTimeframe] = useState<Timeframe>(TIMEFRAMES[0]);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);
    try {
      const result = await fetchAnalysis(selectedPair, selectedTimeframe);
      setAnalysisResult(result);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch analysis. Please check the console for details.');
    } finally {
      setIsLoading(false);
    }
  }, [selectedPair, selectedTimeframe]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      <Header />
      <main className="container mx-auto p-4 space-y-6">
        <PairSelector
          selectedPair={selectedPair}
          setSelectedPair={setSelectedPair}
          selectedTimeframe={selectedTimeframe}
          setSelectedTimeframe={setSelectedTimeframe}
          onAnalyze={handleAnalyze}
          isLoading={isLoading}
        />

        {error && (
          <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg" role="alert">
            <strong className="font-bold">Error: </strong>
            <span className="block sm:inline">{error}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <SignalCard data={analysisResult?.technical ?? null} isLoading={isLoading} />
          </div>
          <div className="lg:col-span-2 space-y-6">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <SentimentGauge data={analysisResult?.sentiment ?? null} isLoading={isLoading} />
                <RiskManager />
             </div>
             <NewsFeed data={analysisResult?.fundamental ?? null} isLoading={isLoading} />
          </div>
        </div>
      </main>
      <footer className="text-center p-4 text-gray-500 text-sm">
        <p>Disclaimer: This is an AI-powered tool for informational purposes only and not financial advice.</p>
      </footer>
    </div>
  );
};

export default App;
