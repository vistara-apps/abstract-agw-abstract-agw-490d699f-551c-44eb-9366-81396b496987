'use client';

import { useState } from 'react';
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { parseEther } from 'viem';

type ContractType = 'ERC20' | 'ERC721' | 'Escrow';

const ERC20_ABI = [
  {
    inputs: [
      { name: 'name', type: 'string' },
      { name: 'symbol', type: 'string' },
      { name: 'initialSupply', type: 'uint256' }
    ],
    stateMutability: 'nonpayable',
    type: 'constructor'
  }
] as const;

export function ContractCreator() {
  const { address } = useAccount();
  const [contractType, setContractType] = useState<ContractType>('ERC20');
  const [formData, setFormData] = useState({
    name: '',
    symbol: '',
    initialSupply: '',
    decimals: '18',
  });

  const { writeContract, data: hash, isPending, error } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!address) return;

    try {
      // Note: In production, you would deploy actual contract bytecode
      // This is a simplified example showing the pattern
      console.log('Deploying contract:', { contractType, formData });
      
      // Example: This would be replaced with actual contract deployment
      // writeContract({
      //   address: FACTORY_ADDRESS,
      //   abi: FACTORY_ABI,
      //   functionName: 'deployERC20',
      //   args: [formData.name, formData.symbol, parseEther(formData.initialSupply)]
      // });
    } catch (err) {
      console.error('Deployment error:', err);
    }
  };

  return (
    <div className="max-w-2xl">
      <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
        <h3 className="text-xl font-bold text-white mb-6">Create New Contract</h3>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-300 mb-3">
            Contract Type
          </label>
          <div className="grid grid-cols-3 gap-4">
            {(['ERC20', 'ERC721', 'Escrow'] as ContractType[]).map((type) => (
              <button
                key={type}
                onClick={() => setContractType(type)}
                className={`p-4 rounded-lg border-2 transition-colors ${
                  contractType === type
                    ? 'border-green-500 bg-green-500 bg-opacity-10 text-green-500'
                    : 'border-gray-700 bg-gray-900 text-gray-400 hover:border-gray-600'
                }`}
              >
                <div className="font-bold">{type}</div>
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {contractType === 'ERC20' && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Token Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="My Token"
                  className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Token Symbol
                </label>
                <input
                  type="text"
                  value={formData.symbol}
                  onChange={(e) => setFormData({ ...formData, symbol: e.target.value })}
                  placeholder="MTK"
                  className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Initial Supply
                </label>
                <input
                  type="number"
                  value={formData.initialSupply}
                  onChange={(e) => setFormData({ ...formData, initialSupply: e.target.value })}
                  placeholder="1000000"
                  className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Decimals
                </label>
                <input
                  type="number"
                  value={formData.decimals}
                  onChange={(e) => setFormData({ ...formData, decimals: e.target.value })}
                  className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500"
                  required
                />
              </div>
            </>
          )}

          {contractType === 'ERC721' && (
            <div className="bg-blue-500 bg-opacity-10 border border-blue-500 rounded-lg p-4">
              <p className="text-blue-500 text-sm">
                ERC-721 NFT contract deployment coming soon. Configure collection name, symbol, and base URI.
              </p>
            </div>
          )}

          {contractType === 'Escrow' && (
            <div className="bg-blue-500 bg-opacity-10 border border-blue-500 rounded-lg p-4">
              <p className="text-blue-500 text-sm">
                Escrow contract deployment coming soon. Configure parties, amount, and release conditions.
              </p>
            </div>
          )}

          <button
            type="submit"
            disabled={isPending || isConfirming || contractType !== 'ERC20'}
            className="w-full bg-green-500 text-black px-6 py-3 rounded-lg hover:bg-green-600 disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors font-bold"
          >
            {isPending || isConfirming ? 'Deploying...' : 'Deploy Contract'}
          </button>

          {error && (
            <div className="bg-red-500 bg-opacity-10 border border-red-500 rounded-lg p-4">
              <p className="text-red-500 text-sm">Error: {error.message}</p>
            </div>
          )}

          {isSuccess && hash && (
            <div className="bg-green-500 bg-opacity-10 border border-green-500 rounded-lg p-4">
              <p className="text-green-500 text-sm mb-2">Contract deployed successfully!</p>
              <a
                href={`https://explorer.testnet.abs.xyz/tx/${hash}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 hover:text-blue-400 text-sm font-mono break-all"
              >
                View on Explorer →
              </a>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
