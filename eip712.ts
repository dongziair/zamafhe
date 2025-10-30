import { TypedDataDomain, TypedDataField } from "ethers";

export const EIP712_DOMAIN_TYPE: TypedDataDomain = {
  name: "FHEVM",
  version: "1",
  chainId: 1, // Replace with actual chain ID
};

export const EIP712_USER_TYPES: Record<string, TypedDataField[]> = {
  UserDecryption: [
    { name: "user", type: "address" },
    { name: "encryptedValue", type: "string" },
  ],
};

export interface EIP712Signature {
  domain: TypedDataDomain;
  types: Record<string, TypedDataField[]>;
  value: Record<string, any>;
  signature: string;
}

