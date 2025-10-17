'use client';

import { useState } from 'react';
import { ContractCreator } from './ContractCreator';
import { ContractList } from './ContractList';
import { TestingEnvironment } from './TestingEnvironment';
import { 
  PlusCircleIcon, 
  RectangleStackIcon, 
  BeakerIcon 
} from '@heroicons/react/24/outline';

type Tab = 'create' | 'manage' | 'test';

export function Dashboard() {
  const [activeTab, setActiveTab] = useState<Tab>('create');

  const tabs = [
    { id: 'create' as Tab, label: 'Create Contract', icon: PlusCircleIcon },
    { id: 'manage' as Tab, label: 'My Contracts', icon: RectangleStackIcon },
    { id: 'test' as Tab, label: 'Testing', icon: BeakerIcon },
  ];

  return (
    <main className="max-w-7xl mx-auto px-6 py-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">Contract Studio</h2>
        <p className="text-gray-400">
          Deploy, manage, and test your smart contracts on Abstract Testnet
        </p>
      </div>

      <div className="border-b border-gray-800 mb-8">
        <nav className="flex gap-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 pb-4 border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-green-500 text-green-500'
                    : 'border-transparent text-gray-400 hover:text-gray-300'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="min-h-96">
        {activeTab === 'create' && <ContractCreator />}
        {activeTab === 'manage' && <ContractList />}
        {activeTab === 'test' && <TestingEnvironment />}
      </div>
    </main>
  );
}
