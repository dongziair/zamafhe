import { useEffect, useState } from "react";
import { useFhevm } from "./FhevmSdkProvider";
import { FhevmSdk } from "../core/FhevmSdk";

export const useEncrypt = (value: number, type: Parameters<FhevmSdk["encrypt"]>[1]) => {
  const { sdk, loading, error } = useFhevm();
  const [encryptedValue, setEncryptedValue] = useState<string | null>(null);
  const [encrypting, setEncrypting] = useState(false);
  const [encryptError, setEncryptError] = useState<Error | null>(null);

  useEffect(() => {
    if (sdk && !loading && !error) {
      setEncrypting(true);
      sdk
        .encrypt(value, type)
        .then(setEncryptedValue)
        .catch(setEncryptError)
        .finally(() => setEncrypting(false));
    }
  }, [sdk, loading, error, value, type]);

  return { encryptedValue, encrypting, encryptError };
};

