import React, { useContext, useEffect, useState } from "react";
import { BrowserProvider, JsonRpcProvider, Signer } from "ethers";
import { FhevmSdk, Provider } from "../core/FhevmSdk";

interface FhevmSdkContextType {
  sdk: FhevmSdk | null;
  loading: boolean;
  error: Error | null;
}

const FhevmSdkContext = React.createContext<FhevmSdkContextType | undefined>(undefined);


export const FhevmSdkProvider: React.FC<{ provider: Provider; signer?: Signer; children: React.ReactNode }> = ({
  provider,
  signer,
  children,
}) => {
  const [sdk, setSdk] = useState<FhevmSdk | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const init = async () => {
      try {
        const fhevmSdk = new FhevmSdk(provider, signer);
        await fhevmSdk.init();
        setSdk(fhevmSdk);
      } catch (err) {
        setError(err as Error);
      } finally {
        setLoading(false);
      }
    };
    init();
  }, [provider, signer]);

  return <FhevmSdkContext.Provider value={{ sdk, loading, error }}>{children}</FhevmSdkContext.Provider>;
};

export const useFhevm = (): FhevmSdkContextType => {
  const context = useContext(FhevmSdkContext);
  if (context === undefined) {
    throw new Error("useFhevm must be used within a FhevmSdkProvider");
  }
  return context;
};

