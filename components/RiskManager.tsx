
import React, { useState, useMemo } from 'react';

const CalculatorIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect width="16" height="20" x="4" y="2" rx="2" /><line x1="8" x2="16" y1="6" y2="6" /><line x1="16" x2="16" y1="14" y2="18" /><line x1="16" x2="12" y1="10" y2="10" /><line x1="12" x2="12" y1="10" y2="14" /><line x1="8" x2="8" y1="10" y2="18" /><line x1="12" x2="8" y1="14" y2="14" />
    </svg>
);

const RiskManager: React.FC = () => {
    const [accountBalance, setAccountBalance] = useState('10000');
    const [riskPercentage, setRiskPercentage] = useState('1');
    const [stopLossPips, setStopLossPips] = useState('20');
    const [pipValue, setPipValue] = useState('10'); // For a standard lot

    const positionSize = useMemo(() => {
        const balance = parseFloat(accountBalance);
        const risk = parseFloat(riskPercentage) / 100;
        const slPips = parseFloat(stopLossPips);
        const pValue = parseFloat(pipValue);

        if (balance > 0 && risk > 0 && slPips > 0 && pValue > 0) {
            const riskAmount = balance * risk;
            const stopLossValue = slPips * pValue;
            const size = riskAmount / stopLossValue;
            return size.toFixed(2);
        }
        return '0.00';
    }, [accountBalance, riskPercentage, stopLossPips, pipValue]);

    return (
        <div className="bg-gray-800 p-4 rounded-lg shadow-lg h-full">
            <h2 className="text-lg font-semibold text-gray-200 mb-3 border-b border-gray-700 pb-2 flex items-center gap-2">
                <CalculatorIcon className="h-5 w-5" />
                Smart Risk Manager
            </h2>
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-300">Account Balance ($)</label>
                    <input type="number" value={accountBalance} onChange={e => setAccountBalance(e.target.value)} className="mt-1 w-full bg-gray-700 border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-white" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-300">Risk per Trade (%)</label>
                    <input type="number" value={riskPercentage} onChange={e => setRiskPercentage(e.target.value)} className="mt-1 w-full bg-gray-700 border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-white" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-300">Stop Loss (pips)</label>
                    <input type="number" value={stopLossPips} onChange={e => setStopLossPips(e.target.value)} className="mt-1 w-full bg-gray-700 border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-white" />
                </div>
            </div>
            <div className="mt-6 pt-4 border-t border-gray-700 text-center">
                <p className="text-gray-300">Recommended Position Size</p>
                <p className="text-3xl font-bold text-blue-400 mt-1">{positionSize} <span className="text-lg">Lots</span></p>
            </div>
        </div>
    );
};

export default RiskManager;
