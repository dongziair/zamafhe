'use client';

import React, { useState } from 'react';
import { useUniversalFhevm, useEncrypt, useUserDecrypt, usePublicDecrypt } from '@fhevm-sdk/react';

export const UniversalFHEExample: React.FC = () => {
  const { sdk, fhevm, isLoading, error } = useUniversalFhevm();
  const { encrypt, encryptedValue: encryptedUint8, isEncrypting: isEncryptingUint8 } = useEncrypt();
  const { userDecrypt, decryptedValue: decryptedUserValue } = useUserDecrypt('0x0000000000000000000000000000000000000000');
  const { publicDecrypt, decryptedValue: decryptedPublicValue } = usePublicDecrypt();

  const [valueToEncrypt, setValueToEncrypt] = useState<number>(42);
  const [encryptedValueForDecryption, setEncryptedValueForDecryption] = useState<string>('');

  const handleEncrypt = async () => {
    await encrypt(valueToEncrypt, 'uint8');
  };

  const handleUserDecrypt = async () => {
    if (encryptedUint8) {
      await userDecrypt(encryptedUint8);
    }
  };

  const handlePublicDecrypt = async () => {
    if (encryptedUint8) {
      await publicDecrypt(encryptedUint8);
    }
  };

  if (isLoading) {
    return <div className="p-4">Loading FHEVM SDK...</div>;
  }

  if (error) {
    return <div className="p-4 text-red-500">Error: {error.message}</div>;
  }

  return (
    <div className="p-6 bg-gray-50 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">Universal FHEVM SDK Example</h2>

      {/* Encryption Section */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2">Encryption</h3>
        <div className="flex gap-2 mb-2">
          <input
            type="number"
            value={valueToEncrypt}
            onChange={(e) => setValueToEncrypt(Number(e.target.value))}
            className="px-3 py-2 border border-gray-300 rounded"
            placeholder="Enter value to encrypt"
          />
          <button
            onClick={handleEncrypt}
            disabled={isEncryptingUint8}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
          >
            {isEncryptingUint8 ? 'Encrypting...' : 'Encrypt (uint8)'}
          </button>
        </div>
        {encryptedUint8 && (
          <div className="p-2 bg-blue-50 border border-blue-200 rounded">
            <p className="text-sm text-gray-600">Encrypted Value:</p>
            <p className="text-xs break-all font-mono">{encryptedUint8}</p>
          </div>
        )}
      </div>

      {/* User Decryption Section */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2">User Decryption</h3>
        <button
          onClick={handleUserDecrypt}
          disabled={!encryptedUint8}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 disabled:opacity-50"
        >
          Decrypt (User)
        </button>
        {decryptedUserValue && (
          <div className="p-2 bg-green-50 border border-green-200 rounded mt-2">
            <p className="text-sm text-gray-600">Decrypted Value:</p>
            <p className="text-xs break-all">{decryptedUserValue}</p>
          </div>
        )}
      </div>

      {/* Public Decryption Section */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2">Public Decryption</h3>
        <button
          onClick={handlePublicDecrypt}
          disabled={!encryptedUint8}
          className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 disabled:opacity-50"
        >
          Decrypt (Public)
        </button>
        {decryptedPublicValue && (
          <div className="p-2 bg-purple-50 border border-purple-200 rounded mt-2">
            <p className="text-sm text-gray-600">Decrypted Value:</p>
            <p className="text-xs break-all">{decryptedPublicValue}</p>
          </div>
        )}
      </div>

      {/* SDK Status */}
      <div className="mt-6 p-4 bg-gray-100 rounded">
        <h3 className="text-lg font-semibold mb-2">SDK Status</h3>
        <p className="text-sm">SDK Initialized: {sdk ? 'Yes' : 'No'}</p>
        <p className="text-sm">FHEVM Instance: {fhevm ? 'Available' : 'Not Available'}</p>
      </div>
    </div>
  );
};
