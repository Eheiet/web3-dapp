import { ethers } from 'ethers';

// 格式化地址
export const formatAddress = (address: string | undefined) => {
  if (!address) return 'N/A';
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
};

// 格式化金额（Wei → Ether）
export const formatAmount = (amount: ethers.BigNumber | undefined, decimals = 4) => {
  if (!amount) return '0';
  return Number(ethers.utils.formatEther(amount)).toFixed(decimals);
};

// 解析金额（Ether → Wei）
export const parseAmount = (amount: string) => {
  if (!amount || isNaN(Number(amount))) return ethers.utils.parseEther('0');
  return ethers.utils.parseEther(amount);
};