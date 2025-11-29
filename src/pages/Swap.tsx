import { useState } from 'react';
import { Button, Input, Select, Card, Typography, Alert } from 'antd';

const { Title } = Typography;

const Swap = () => {
  const [fromToken, setFromToken] = useState('TOKEN_A');
  const [toToken, setToToken] = useState('TOKEN_B');
  const [amount, setAmount] = useState('');
  const [connected, setConnected] = useState(false);

  const handleConnect = async () => {
    if (window.ethereum) {
      try {
        await window.ethereum.request({ method: 'eth_requestAccounts' });
        setConnected(true);
      } catch (error) {
        console.error('连接失败:', error);
      }
    } else {
      alert('请安装 MetaMask!');
    }
  };

  const toggleTokens = () => {
    setFromToken(toToken);
    setToToken(fromToken);
  };

  const handleSwap = () => {
    if (!amount) return;
    alert(`交换 ${amount} ${fromToken} 到 ${toToken} 成功！`);
    setAmount('');
  };

  return (
    <Card style={{ maxWidth: '600px', margin: '50px auto', padding: '30px' }}>
      <Title level={2} style={{ textAlign: 'center', marginBottom: '30px' }}>
        代币交换
      </Title>

      {!connected && (
        <Alert 
          message="请先连接钱包" 
          type="info" 
          showIcon 
          style={{ marginBottom: '20px' }}
          action={
            <Button type="primary" onClick={handleConnect}>
              连接钱包
            </Button>
          }
        />
      )}

      <div style={{ marginBottom: '20px' }}>
        <Select 
          value={fromToken} 
          onChange={setFromToken} 
          style={{ width: '100%', marginBottom: '10px' }}
          disabled={!connected}
        >
          <Select.Option value="TOKEN_A">TOKEN A</Select.Option>
          <Select.Option value="TOKEN_B">TOKEN B</Select.Option>
        </Select>
        <Input 
          placeholder="输入数量" 
          value={amount} 
          onChange={(e) => setAmount(e.target.value)}
          disabled={!connected}
        />
      </div>

      <div style={{ textAlign: 'center', margin: '15px 0' }}>
        <Button onClick={toggleTokens} disabled={!connected}>
          ↔ 切换代币
        </Button>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <Select 
          value={toToken} 
          onChange={setToToken} 
          style={{ width: '100%', marginBottom: '10px' }}
          disabled={!connected}
        >
          <Select.Option value="TOKEN_A">TOKEN A</Select.Option>
          <Select.Option value="TOKEN_B">TOKEN B</Select.Option>
        </Select>
        <Input placeholder="接收数量" disabled />
      </div>

      <Button 
        type="primary" 
        onClick={handleSwap} 
        disabled={!connected || !amount}
        block
        size="large"
      >
        交换代币
      </Button>
    </Card>
  );
};

export default Swap;