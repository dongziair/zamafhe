import { BrowserProvider, JsonRpcProvider, Signer } from 'ethers';
import { createFhevmInstance } from '../internal/fhevm';
import { FhevmInstance } from '../fhevmTypes';
import { EIP712_DOMAIN_TYPE, EIP712_USER_TYPES } from '../eip712';
import { initFhevm } from '../internal/fhevm'; // Assuming initFhevm is now exported or available globally

export type Provider = BrowserProvider | JsonRpcProvider;

export class UniversalFhevmSdk {
  private fhevm?: FhevmInstance;
  private provider: Provider;
  private signer?: Signer;
  private signal: AbortSignal;

  constructor(provider: Provider, signer?: Signer) {
    this.provider = provider;
    this.signer = signer;
    this.signal = new AbortController().signal; // Simple signal for now
  }

  public async init(): Promise<void> {
    if (this.fhevm) return;
    
    // 1. Initialize FHEVM SDK
    await initFhevm();

    // 2. Create FHEVM Instance
    this.fhevm = await createFhevmInstance({
      provider: this.provider as any, // Cast to any to match Eip1193Provider | string
      signal: this.signal,
    });
  }

  public getFhevmInstance(): FhevmInstance {
    if (!this.fhevm) {
      throw new Error('FHEVM not initialized. Call init() first.');
    }
    return this.fhevm;
  }

  public async getPublicKey(address: string): Promise<string> {
    const { publicKey } = await this.fhevm!.getPublicKey(address);
    return publicKey;
  }

  public async encrypt(value: number | string, type: 'uint8' | 'uint16' | 'uint32' | 'uint64' | 'address'): Promise<string> {
    const fhevm = this.getFhevmInstance();
    
    // This is a simplified example. Real encryption would use specific FHE types.
    switch (type) {
      case 'uint8':
        return fhevm.encrypt8(value as number).toString();
      case 'uint16':
        return fhevm.encrypt16(value as number).toString();
      case 'uint32':
        return fhevm.encrypt32(value as number).toString();
      case 'uint64':
        return fhevm.encrypt64(value as number).toString();
      case 'address':
        // Assuming value is an address string for this case
        return fhevm.encryptAddress(value as string).toString();
      default:
        throw new Error(`Unsupported encryption type: ${type}`);
    }
  }

  public async userDecrypt(encryptedValue: string, userAddress: string): Promise<string> {
    if (!this.signer) {
      throw new Error('Signer not provided for user decryption.');
    }
    
    // 1. Get EIP712 domain and types (Need to fetch chainId dynamically)
    const chainId = await this.provider.getNetwork().then(net => Number(net.chainId));
    const domain = { ...EIP712_DOMAIN_TYPE, chainId };
    
    // 2. Sign the typed data
    const signature = await this.signer.signTypedData(
      domain,
      EIP712_USER_TYPES,
      { user: userAddress, encryptedValue },
    );

    // 3. Decrypt using FHEVM instance (This is a placeholder for actual decryption logic)
    // In a real scenario, the decryption would be done via a call to the FHEVM instance 
    // or a relayer service using the signature.
    
    console.log('Simulating user decryption with signature:', signature);
    
    // Placeholder for actual relayer/contract call
    // const decryptedValue = await this.fhevm.decrypt(encryptedValue, signature);
    
    return `Decrypted value for ${encryptedValue} by ${userAddress} (Simulated)`;
  }

  public async publicDecrypt(encryptedValue: string): Promise<string> {
    // Public decryption is typically done by the relayer or a contract call 
    // that uses the public key.
    
    // Placeholder for actual relayer/contract call
    console.log('Simulating public decryption for:', encryptedValue);
    
    return `Publicly decrypted value for ${encryptedValue} (Simulated)`;
  }

  // Utility to create a contract instance with the FHEVM signer/provider
  public createContractInstance(abi: any, address: string): any {
    if (this.signer) {
        return new (require('ethers').Contract)(address, abi, this.signer);
    }
    return new (require('ethers').Contract)(address, abi, this.provider);
  }
}
