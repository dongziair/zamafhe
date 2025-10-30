# Universal FHEVM SDK Project

## 项目简介

本项目旨在响应 Zama.ai 的**开发者计划赏金追踪**要求，构建一个**通用 FHEVM SDK**。该 SDK 旨在提供一个独立于框架的核心库，并提供一套易于集成的 React Hooks，以简化在去中心化应用（dApp）中集成全同态加密（FHE）功能的过程。

本项目基于 Zama.ai 官方提供的 `fhevm-react-template` 模板进行开发和扩展。

## 核心特性

| 特性 | 描述 | 文件路径 |
| :--- | :--- | :--- |
| **通用 SDK 核心** | 封装了 FHEVM 实例的创建、密钥管理、加密和解密签名逻辑。 | `packages/fhevm-sdk/src/core/UniversalFhevmSdk.ts` |
| **React Hooks** | 提供 `useUniversalFhevm`、`useEncrypt`、`useUserDecrypt` 和 `usePublicDecrypt` 等 Hooks，简化 React 应用集成。 | `packages/fhevm-sdk/src/react/*` |
| **SDK 初始化优化** | 将 SDK 的初始化逻辑从实例创建中分离，使其可以独立控制加载状态。 | `packages/fhevm-sdk/src/internal/fhevm.ts` |
| **示例应用** | 一个 Next.js 组件，演示了如何使用新的 Hooks 进行 FHE 操作。 | `packages/nextjs/app/_components/UniversalFHEExample.tsx` |

## 技术栈

*   **TypeScript**：用于 SDK 和 React Hooks 的类型安全开发。
*   **ethers.js**：用于与 EVM 兼容链进行交互，包括签名和提供者。
*   **@fhevm/sdk**：Zama.ai 提供的 FHEVM 核心 SDK。
*   **React / Next.js**：用于示例应用和 Hooks 的开发。
*   **pnpm**：Monorepo 包管理工具。

## 快速开始

本项目是一个 Monorepo 结构，包含 `fhevm-sdk`（核心库）和 `nextjs`（示例应用）等包。

### 1. 安装依赖

在项目根目录运行以下命令安装所有依赖：

```bash
pnpm install
```

### 2. 构建 SDK

首先，构建修改后的 `fhevm-sdk` 包：

```bash
pnpm --filter ./packages/fhevm-sdk build
```

### 3. 运行示例应用

进入 `packages/nextjs` 目录并运行 Next.js 应用：

```bash
cd packages/nextjs
pnpm dev
```

应用将在 `http://localhost:3000` 启动。您可以在 `packages/nextjs/app/_components/UniversalFHEExample.tsx` 中查看和测试新的通用 FHEVM SDK 的功能。

## 核心 SDK 使用

### 初始化和实例获取

```typescript
import { BrowserProvider } from 'ethers';
import { UniversalFhevmSdk } from '@fhevm-sdk/core';

// 假设 provider 是一个已连接的 Ethers Provider
const provider = new BrowserProvider(window.ethereum);
const signer = await provider.getSigner();

// 创建 SDK 实例
const sdk = new UniversalFhevmSdk(provider, signer);

// 初始化 SDK (加载 FHEVM WASM 模块)
await sdk.init();

// 获取 FHEVM 实例
const fhevmInstance = sdk.getFhevmInstance();
```

### 加密操作

```typescript
// 加密一个 uint8 值
const encryptedUint8 = await sdk.encrypt(42, 'uint8');
console.log('Encrypted uint8:', encryptedUint8);

// 加密一个地址
const encryptedAddress = await sdk.encrypt('0x...', 'address');
console.log('Encrypted address:', encryptedAddress);
```

## React Hooks 使用

### Provider 设置

将您的应用包裹在 `UniversalFhevmProvider` 中：

```tsx
import { UniversalFhevmProvider } from '@fhevm-sdk/react';
import { useEthersProvider, useEthersSigner } from 'wagmi-ethers'; // 假设使用 wagmi-ethers

function App() {
  const provider = useEthersProvider();
  const signer = useEthersSigner();

  return (
    <UniversalFhevmProvider provider={provider} signer={signer}>
      <YourComponent />
    </UniversalFhevmProvider>
  );
}
```

### Hooks 示例

```tsx
import { useEncrypt, useUserDecrypt } from '@fhevm-sdk/react';

function YourComponent() {
  const { encrypt, encryptedValue, isEncrypting } = useEncrypt();
  const { userDecrypt, decryptedValue, isDecrypting } = useUserDecrypt('0x...');

  const handleEncryptAndDecrypt = async () => {
    const encrypted = await encrypt(100, 'uint8');
    if (encrypted) {
      await userDecrypt(encrypted);
    }
  };

  return (
    <div>
      <button onClick={handleEncryptAndDecrypt} disabled={isEncrypting || isDecrypting}>
        {isEncrypting ? 'Encrypting...' : (isDecrypting ? 'Decrypting...' : 'Encrypt & Decrypt')}
      </button>
      {encryptedValue && <p>Encrypted: {encryptedValue}</p>}
      {decryptedValue && <p>Decrypted: {decryptedValue}</p>}
    </div>
  );
}
```
