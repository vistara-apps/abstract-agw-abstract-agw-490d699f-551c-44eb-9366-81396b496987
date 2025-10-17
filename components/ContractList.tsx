'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import { DocumentDuplicateIcon, ArrowTopRightOnSquareIcon } from '@heroicons/react/24/outline';

interface Contract {
  id: string;
  name: string;
  type: string;
  address: string;
  deployedAt: string;
  status: 'deployed' | 'pending' | 'failed';
}

export function ContractList() {
  const { address } = useAccount();
  
  // Mock data - in production, fetch from backend or blockchain
  const [contracts] = useState<Contract[]>([
    {
      id: '1',
      name: 'My Token',
      type: 'ERC20',
      address: '0x1234567890123456789012345678901234567890',
      deployedAt: new Date().toISOString(),
      status: 'deployed',
    },
  ]);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  if (contracts.length === 0) {
    return (
      <div className="bg-gray-800 border border-gray-700 rounded-lg p-12 text-center">
        <p className="text-gray-400 mb-4">No contracts deployed yet</p>
        <p className="text-gray-500 text-sm">
          Deploy your first contract using the Create Contract tab
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {contracts.map((contract) => (
        <div
          key={contract.id}
          className="bg-gray-800 border border-gray-700 rounded-lg p-6 hover:border-gray-600 transition-colors"
        >
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-lg font-bold text-white mb-1">{contract.name}</h3>
              <span className="inline-block bg-blue-500 bg-opacity-20 text-blue-500 px-3 py-1 rounded text-sm font-medium">
                {contract.type}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div
                className={`w-2 h-2 rounded-full ${
                  contract.status === 'deployed'
                    ? 'bg-green-500'
                    : contract.status === 'pending'
                    ? 'bg-blue-500'
                    : 'bg-red-500'
                }`}
              ></div>
              <span className="text-sm text-gray-400 capitalize">{contract.status}</span>
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-xs text-gray-500 mb-1">Contract Address</label>
              <div className="flex items-center gap-2">
                <code className="text-sm text-gray-300 font-mono bg-gray-900 px-3 py-2 rounded flex-1">
                  {contract.address}
                </code>
                <button
                  onClick={() => copyToClipboard(contract.address)}
                  className="p-2 bg-gray-900 hover:bg-gray-700 rounded transition-colors"
                  title="Copy address"
                >
                  <DocumentDuplicateIcon className="w-5 h-5 text-gray-400" />
                </button>
                <a
                  href={`https://explorer.testnet.abs.xyz/address/${contract.address}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-gray-900 hover:bg-gray-700 rounded transition-colors"
                  title="View on Explorer"
                >
                  <ArrowTopRightOnSquareIcon className="w-5 h-5 text-gray-400" />
                </a>
              </div>
            </div>

            <div>
              <label className="block text-xs text-gray-500 mb-1">Deployed</label>
              <p className="text-sm text-gray-300">
                {new Date(contract.deployedAt).toLocaleString()}
              </p>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-gray-700 flex gap-3">
            <button className="flex-1 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors text-sm font-medium">
              Interact
            </button>
            <button className="flex-1 bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors text-sm font-medium">
              View Details
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
