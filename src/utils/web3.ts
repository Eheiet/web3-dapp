import { ethers } from 'ethers';

// 连接钱包
export const connectWallet = async () => {
  if (window.ethereum) {
    try {
      await window.ethereum.request({ method: 'eth_requestAccounts' });
      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const signer = provider.getSigner();
      const address = await signer.getAddress();
      return { provider, signer, address };
    } catch (error) {
      console.error('连接失败:', error);
      return null;
    }
  } else {
    alert('请安装 MetaMask!');
    return null;
  }
};

// 读取合约数据
export const readContract = async (contractAddress: string, abi: any[], method: string, args: any[] = []) => {
  if (!window.ethereum) return null;
  
  try {
    const provider = new ethers.providers.Web3Provider(window.ethereum);
    const contract = new ethers.Contract(contractAddress, abi, provider);
    return await contract[method](...args);
  } catch (error) {
    console.error('读取失败:', error);
    return null;
  }
};

// 写入合约数据
export const writeContract = async (contractAddress: string, abi: any[], method: string, args: any[] = []) => {
  if (!window.ethereum) return null;
  
  try {
    const provider = new ethers.providers.Web3Provider(window.ethereum);
    const signer = provider.getSigner();
    const contract = new ethers.Contract(contractAddress, abi, signer);
    const tx = await contract[method](...args);
    await tx.wait();
    return tx;
  } catch (error) {
    console.error('写入失败:', error);
    return null;
  }
};

// 格式化金额
export const formatAmount = (amount: ethers.BigNumber | undefined) => {
  if (!amount) return '0';
  return ethers.utils.formatEther(amount).slice(0, 6);
};

// 解析金额
export const parseAmount = (amount: string) => {
  return ethers.utils.parseEther(amount || '0');
};