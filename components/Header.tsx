'use client';

import { useAccount, useConnect, useDisconnect } from 'wagmi';
import { BeakerIcon } from '@heroicons/react/24/outline';

export function Header() {
  const { address, isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();

  const handleConnect = () => {
    if (connectors.length > 0) {
      connect({ connector: connectors[0] });
    }
  };

  return (
    <header className="bg-black border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BeakerIcon className="w-8 h-8 text-green-500" />
            <h1 className="text-xl font-bold text-white">
              Abstract Contract Studio
            </h1>
          </div>

          <div className="flex items-center gap-4">
            {isConnected ? (
              <>
                <div className="hidden md:flex items-center gap-2 bg-gray-800 px-4 py-2 rounded-lg">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-300">
                    {address?.slice(0, 6)}...{address?.slice(-4)}
                  </span>
                </div>
                <button
                  onClick={() => disconnect()}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors text-sm font-medium"
                >
                  Disconnect
                </button>
              </>
            ) : (
              <button
                onClick={handleConnect}
                className="bg-green-500 text-black px-6 py-2 rounded-lg hover:bg-green-600 transition-colors text-sm font-bold"
              >
                Connect Wallet
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
