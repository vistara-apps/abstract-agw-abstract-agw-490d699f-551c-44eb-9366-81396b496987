'use client';

import { useState } from 'react';
import { PlayIcon } from '@heroicons/react/24/solid';

export function TestingEnvironment() {
  const [contractAddress, setContractAddress] = useState('');
  const [functionName, setFunctionName] = useState('');
  const [parameters, setParameters] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [isSimulating, setIsSimulating] = useState(false);

  const handleSimulate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSimulating(true);
    
    // Simulate delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setResult(JSON.stringify({
      success: true,
      returnValue: '1000000000000000000',
      gasEstimate: '21000',
      events: [],
    }, null, 2));
    
    setIsSimulating(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
        <h3 className="text-xl font-bold text-white mb-6">Simulation Setup</h3>

        <form onSubmit={handleSimulate} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Contract Address
            </label>
            <input
              type="text"
              value={contractAddress}
              onChange={(e) => setContractAddress(e.target.value)}
              placeholder="0x..."
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 font-mono text-sm"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Function Name
            </label>
            <input
              type="text"
              value={functionName}
              onChange={(e) => setFunctionName(e.target.value)}
              placeholder="balanceOf"
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Parameters (JSON)
            </label>
            <textarea
              value={parameters}
              onChange={(e) => setParameters(e.target.value)}
              placeholder='["0x..."]'
              rows={4}
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 font-mono text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={isSimulating}
            className="w-full bg-green-500 text-black px-6 py-3 rounded-lg hover:bg-green-600 disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors font-bold flex items-center justify-center gap-2"
          >
            <PlayIcon className="w-5 h-5" />
            {isSimulating ? 'Simulating...' : 'Run Simulation'}
          </button>
        </form>
      </div>

      <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
        <h3 className="text-xl font-bold text-white mb-6">Simulation Result</h3>

        {result ? (
          <div className="bg-gray-900 border border-gray-700 rounded-lg p-4">
            <pre className="text-sm text-green-500 font-mono overflow-x-auto">
              {result}
            </pre>
          </div>
        ) : (
          <div className="bg-gray-900 border border-gray-700 rounded-lg p-8 text-center">
            <p className="text-gray-500">
              Run a simulation to see results here
            </p>
          </div>
        )}

        <div className="mt-6 space-y-3">
          <div className="bg-blue-500 bg-opacity-10 border border-blue-500 rounded-lg p-4">
            <h4 className="text-blue-500 font-medium mb-2 text-sm">Testing Tips</h4>
            <ul className="text-blue-400 text-sm space-y-1 list-disc list-inside">
              <li>Test read functions first to verify contract state</li>
              <li>Use simulation before sending real transactions</li>
              <li>Check gas estimates to optimize costs</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
