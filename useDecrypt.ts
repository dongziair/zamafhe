import { useEffect, useState } from "react";
import { useFhevm } from "./FhevmSdkProvider";

export const useUserDecrypt = (encryptedValue: string, userAddress: string) => {
  const { sdk, loading, error } = useFhevm();
  const [decryptedValue, setDecryptedValue] = useState<string | null>(null);
  const [decrypting, setDecrypting] = useState(false);
  const [decryptError, setDecryptError] = useState<Error | null>(null);

  useEffect(() => {
    if (sdk && !loading && !error) {
      setDecrypting(true);
      sdk
        .userDecrypt(encryptedValue, userAddress)
        .then(setDecryptedValue)
        .catch(setDecryptError)
        .finally(() => setDecrypting(false));
    }
  }, [sdk, loading, error, encryptedValue, userAddress]);

  return { decryptedValue, decrypting, decryptError };
};

export const usePublicDecrypt = (encryptedValue: string) => {
  const { sdk, loading, error } = useFhevm();
  const [decryptedValue, setDecryptedValue] = useState<string | null>(null);
  const [decrypting, setDecrypting] = useState(false);
  const [decryptError, setDecryptError] = useState<Error | null>(null);

  useEffect(() => {
    if (sdk && !loading && !error) {
      setDecrypting(true);
      sdk
        .publicDecrypt(encryptedValue)
        .then(setDecryptedValue)
        .catch(setDecryptError)
        .finally(() => setDecrypting(false));
    }
  }, [sdk, loading, error, encryptedValue]);

  return { decryptedValue, decrypting, decryptError };
};

