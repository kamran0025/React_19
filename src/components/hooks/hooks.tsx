import { Tabs, type TabsProps } from "antd";
import UseFormStatus from "./useFormStatus";
import UseOptimistic from "./useOptimistic";
import UseActionState from "./useActionState";
import UseHook from "./useHook";

const onChange = (key: string) => {
  console.log("Hooks tab changed to", key);
};

const items: TabsProps["items"] = [
  {
    key: "1",
    label: "useActionState()",
    children: <UseActionState />,
  },
  {
    key: "2",
    label: "useFormStatus()",
    children: <UseFormStatus />,
  },
  {
    key: "3",
    label: "useOptimistic()",
    children: <UseOptimistic />,
  },
  {
    key: "4",
    label: "use()",
    children: (
     <UseHook />

    ),
  },
];

const Hooks = () => {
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

export default Hooks;
