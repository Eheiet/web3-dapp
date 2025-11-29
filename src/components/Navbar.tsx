import { Layout, Menu } from 'antd';
import ConnectButton from './ConnectButton';

const { Header } = Layout;

const Navbar = () => {
  return (
    <Header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <div className="logo" style={{ color: 'white', fontSize: '20px', fontWeight: 'bold' }}>
        Web3 DApp
      </div>
      <Menu theme="dark" mode="horizontal" defaultSelectedKeys={['swap']}>
        <Menu.Item key="swap">Swap</Menu.Item>
      </Menu>
      <ConnectButton />
    </Header>
  );
};

export default Navbar;