import { useContractRead, useContractWrite } from 'wagmi';
import { ethers } from 'ethers';

// 合约读取Hook（Wagmi v0.x）
export const useContractRead = (
  address: string,
  abi: any[],
  functionName: string,
  args?: any[]
) => {
  return useContractRead({
    addressOrName: address,
    contractInterface: abi,
    functionName,
    args,
    enabled: !!args,
  });
};

// 合约写入Hook（Wagmi v0.x）
export const useContractWrite = (
  address: string,
  abi: any[],
  functionName: string,
  args?: any[]
) => {
  return useContractWrite({
    addressOrName: address,
    contractInterface: abi,
    functionName,
    args,
    enabled: !!args,
  });
};