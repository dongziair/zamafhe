import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { BrowserProvider, JsonRpcProvider, Signer } from 'ethers';
import { UniversalFhevmSdk, Provider } from '../core/UniversalFhevmSdk';
import { FhevmInstance } from '../fhevmTypes';

interface FhevmContextType {
  sdk: UniversalFhevmSdk | null;
  fhevm: FhevmInstance | null;
  isLoading: boolean;
  error: Error | null;
  init: () => Promise<void>;
}

const FhevmContext = createContext<FhevmContextType | undefined>(undefined);

interface UniversalFhevmProviderProps {
  provider: Provider;
  signer?: Signer;
  children: ReactNode;
}

export const UniversalFhevmProvider: React.FC<UniversalFhevmProviderProps> = ({ provider, signer, children }) => {
  const [sdk, setSdk] = useState<UniversalFhevmSdk | null>(null);
  const [fhevm, setFhevm] = useState<FhevmInstance | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const init = async () => {
    if (sdk) return;

    setIsLoading(true);
    setError(null);
    try {
      const newSdk = new UniversalFhevmSdk(provider, signer);
      await newSdk.init();
      setSdk(newSdk);
      setFhevm(newSdk.getFhevmInstance());
    } catch (e) {
      setError(e as Error);
      console.error('FHEVM SDK initialization failed:', e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    init();
  }, [provider, signer]);

  const contextValue: FhevmContextType = {
    sdk,
    fhevm,
    isLoading,
    error,
    init,
  };

  return <FhevmContext.Provider value={contextValue}>{children}</FhevmContext.Provider>;
};

export const useUniversalFhevm = (): FhevmContextType => {
  const context = useContext(FhevmContext);
  if (context === undefined) {
    throw new Error('useUniversalFhevm must be used within a UniversalFhevmProvider');
  }
  return context;
};
