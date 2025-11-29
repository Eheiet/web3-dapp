import { Card, Typography, Row, Col } from 'antd';
import { SwapOutlined, FundOutlined, RocketOutlined, SafetyOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';

const { Title, Paragraph } = Typography;

const Home = () => {
  const features = [
    {
      title: 'Swap',
      icon: <SwapOutlined />,
      description: '即时兑换代币，低滑点，高效率',
      link: '/swap',
    },
    {
      title: 'Pool',
      icon: <SafetyOutlined />,
      description: '质押代币获取收益，安全稳定',
      link: '/pool',
    },
    {
      title: 'Farm',
      icon: <FundOutlined />,
      description: '流动性挖矿，高年化收益',
      link: '/farm',
    },
    {
      title: 'Launchpad',
      icon: <RocketOutlined />,
      description: '参与新代币发行，早期投资机会',
      link: '/launchpad',
    },
  ];

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <Title level={2}>Web3 DApp 平台</Title>
        <Paragraph>一站式去中心化金融服务，支持代币交换、质押挖矿和新币发行</Paragraph>
      </div>

      <Row gutter={[20, 20]}>
        {features.map((item, index) => (
          <Col xs={24} sm={12} md={6} key={index}>
            <Card 
              hoverable 
              style={{ height: '100%', textAlign: 'center', padding: '20px' }}
              cover={<div style={{ fontSize: '40px', marginBottom: '20px' }}>{item.icon}</div>}
            >
              <Title level={4}>{item.title}</Title>
              <Paragraph>{item.description}</Paragraph>
              <Link to={item.link} style={{ color: '#1890ff' }}>
                立即体验 →
              </Link>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default Home;