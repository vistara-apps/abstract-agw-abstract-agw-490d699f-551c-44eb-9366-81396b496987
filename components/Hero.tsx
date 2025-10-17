'use client';

import { useConnect } from 'wagmi';
import { RocketLaunchIcon, ShieldCheckIcon, BeakerIcon } from '@heroicons/react/24/outline';

export function Hero() {
  const { connect, connectors } = useConnect();

  const handleConnect = () => {
    if (connectors.length > 0) {
      connect({ connector: connectors[0] });
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="text-center max-w-4xl mx-auto">
        <h2 className="text-5xl font-bold text-white mb-6">
          Streamline Smart Contract Development
        </h2>
        <p className="text-xl text-gray-400 mb-8">
          Deploy, manage, and test smart contracts on Abstract Testnet with no code required. Built with Abstract Global Wallet for seamless authentication.
        </p>
        <button
          onClick={handleConnect}
          className="bg-green-500 text-black px-8 py-4 rounded-lg hover:bg-green-600 transition-colors text-lg font-bold shadow-lg"
        >
          Get Started with AGW
        </button>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <RocketLaunchIcon className="w-12 h-12 text-green-500 mb-4 mx-auto" />
            <h3 className="text-xl font-bold text-white mb-2">No-Code Deploy</h3>
            <p className="text-gray-400">
              Create and deploy ERC-20, ERC-721, and custom contracts without writing Solidity
            </p>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <ShieldCheckIcon className="w-12 h-12 text-blue-500 mb-4 mx-auto" />
            <h3 className="text-xl font-bold text-white mb-2">Lifecycle Management</h3>
            <p className="text-gray-400">
              Monitor, interact, and manage all your deployed contracts from one dashboard
            </p>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <BeakerIcon className="w-12 h-12 text-red-500 mb-4 mx-auto" />
            <h3 className="text-xl font-bold text-white mb-2">Testing Environment</h3>
            <p className="text-gray-400">
              Simulate transactions and test contract interactions before deploying
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
