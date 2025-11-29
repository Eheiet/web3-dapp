import { useContractRead } from './useContract';
import erc20Abi from '@/abis/ERC20.json';

export const useTokenBalance = (tokenAddress: string, walletAddress: string | undefined) => {
  return useContractRead(
    tokenAddress,
    erc20Abi,
    'balanceOf',
    walletAddress ? [walletAddress] : undefined
  );
};