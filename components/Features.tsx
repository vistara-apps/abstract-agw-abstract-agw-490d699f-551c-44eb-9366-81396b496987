'use client';

import { CheckCircleIcon } from '@heroicons/react/24/solid';

const features = [
  'Social login with Google, Apple, Email, and Passkeys',
  'Gasless transactions via Abstract Global Wallet',
  'Cross-application smart contract wallet',
  'Real-time sync with Abstract Explorer',
  'Built on ZK Stack with native account abstraction',
  'Designed to scale to 100M+ users',
];

export function Features() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20 border-t border-gray-800">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-white mb-4">
          Powered by Abstract Global Wallet
        </h2>
        <p className="text-gray-400 text-lg">
          Enterprise-grade infrastructure for the next generation of Web3 apps
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {features.map((feature, index) => (
          <div key={index} className="flex items-start gap-3">
            <CheckCircleIcon className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
            <p className="text-gray-300">{feature}</p>
          </div>
        ))}
      </div>

      <div className="mt-16 bg-gray-800 border border-gray-700 rounded-lg p-8 max-w-4xl mx-auto">
        <h3 className="text-xl font-bold text-white mb-4">Abstract Testnet Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-gray-400">Chain ID:</span>
            <span className="text-white ml-2 font-mono">11124</span>
          </div>
          <div>
            <span className="text-gray-400">RPC:</span>
            <span className="text-white ml-2 font-mono text-xs">api.testnet.abs.xyz</span>
          </div>
          <div className="md:col-span-2">
            <span className="text-gray-400">Explorer:</span>
            <a
              href="https://explorer.testnet.abs.xyz"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 ml-2 hover:text-blue-400 font-mono text-xs"
            >
              explorer.testnet.abs.xyz
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
