import { useState } from 'react';
import { Button } from 'antd';

const ConnectButton = () => {
  const [address, setAddress] = useState('');

  const handleConnect = async () => {
    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({ 
          method: 'eth_requestAccounts' 
        });
        setAddress(accounts[0]);
      } catch (error) {
        console.error('连接失败:', error);
      }
    } else {
      alert('请安装 MetaMask!');
    }
  };

  return (
    <Button 
      type={address ? "default" : "primary"} 
      onClick={handleConnect}
      style={{ marginLeft: '10px' }}
    >
      {address ? `${address.slice(0, 6)}...${address.slice(-4)}` : "Connect Wallet"}
    </Button>
  );
};

export default ConnectButton;