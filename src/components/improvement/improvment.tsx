import { Tabs, type TabsProps } from "antd";
import UseRef from "./useRef";

const onChange = (key: string) => {
  console.log("Hooks tab changed to", key);
};

const items: TabsProps["items"] = [
  {
    key: "1",
    label: "useRef()",
    children: <UseRef />,
  },
];

const Improvements = () => {
  return (
    <Tabs
      className="w-full"
      size="large"
      tabBarGutter={20}
      defaultActiveKey="1"
      items={items}
      onChange={onChange}
    />
  );
};

export default Improvements;
