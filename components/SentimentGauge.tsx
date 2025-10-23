
import React from 'react';
import { MarketSentiment } from '../types';
import LoadingSpinner from './LoadingSpinner';

interface SentimentGaugeProps {
  data: MarketSentiment | null;
  isLoading: boolean;
}

const SentimentGauge: React.FC<SentimentGaugeProps> = ({ data, isLoading }) => {
    const CardWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
        <div className="bg-gray-800 p-4 rounded-lg shadow-lg h-full">
            <h2 className="text-lg font-semibold text-gray-200 mb-4 border-b border-gray-700 pb-2">Market Sentiment</h2>
            {children}
        </div>
    );

    if (isLoading) {
        return <CardWrapper><div className="flex items-center justify-center pt-8"><LoadingSpinner /></div></CardWrapper>;
    }

    if (!data) {
        return <CardWrapper><p className="text-gray-400 text-center pt-8">Sentiment data will appear here.</p></CardWrapper>;
    }

    return (
        <CardWrapper>
            <div className="w-full">
                <div className="flex justify-between text-sm font-medium mb-1">
                    <span className="text-green-400">Buyers</span>
                    <span className="text-red-400">Sellers</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-6 flex overflow-hidden">
                    <div
                        className="bg-green-500 h-6 flex items-center justify-center text-white font-bold transition-all duration-500"
                        style={{ width: `${data.buy_percentage}%` }}
                    >
                        {data.buy_percentage}%
                    </div>
                    <div
                        className="bg-red-500 h-6 flex items-center justify-center text-white font-bold transition-all duration-500"
                        style={{ width: `${data.sell_percentage}%` }}
                    >
                        {data.sell_percentage}%
                    </div>
                </div>
            </div>
        </CardWrapper>
    );
};

export default SentimentGauge;
