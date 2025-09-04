import { Tabs, type TabsProps } from 'antd'
import CSR from './csr';
import SSR from './ssr';

const CSR_SSR = () => {
    const onChange = (key: string) => {
  console.log("Hooks tab changed to", key);
};

const items: TabsProps["items"] = [
  {
    key: "1",
    label: "Client-Side Rendering (CSR)",
    children: <CSR />,
  },
    {
    key: "2",
    label: "Server-Side Rendering (SSR)",
    children: <SSR />,
  },
];

  return (
    <Tabs
      className="w-full"
      size="large"
      tabBarGutter={20}
      defaultActiveKey="1"
      items={items}
      onChange={onChange}
    />
  )
}

export default CSR_SSR