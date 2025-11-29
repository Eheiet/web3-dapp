import { Layout } from 'antd';
import Navbar from './components/Navbar';
import { Routes, Route } from 'react-router-dom';
import Swap from './pages/Swap';

const { Content, Footer } = Layout;

function App() {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Navbar />
      <Content style={{ padding: '20px' }}>
        <Routes>
          <Route path="/" element={<Swap />} />
        </Routes>
      </Content>
      <Footer style={{ textAlign: 'center' }}>
        Web3 DApp ©{new Date().getFullYear()}
      </Footer>
    </Layout>
  );
}

export default App;