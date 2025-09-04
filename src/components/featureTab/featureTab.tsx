import React from "react";
import { Tabs } from "antd";
import type { TabsProps } from "antd";
import Hooks from "../hooks/hooks";
import CSR_SSR from "../csrSsr/csrSsr";
import Improvements from "../improvement/improvment";
import WebComponent from "../webComponent/webComponet";

const onChange = (key: string) => {
  console.log(key);
};

const items: TabsProps["items"] = [
  {
    key: "1",
    label: "Hooks",
    children: <Hooks />,
  },
  // {
  //   key: "2",
  //   label: "CSR/SSR",
  //   children: <CSR_SSR />,
  // },
  {
    key: "3",
    label: "Improvement",
    children: <Improvements />,
  },
  {
    key: "4",
    label: "Web Components",
    children: <WebComponent />
  },
  
];

const FeatureTab = () => {
  return (
    <div className="w-full flex justify-center">
      <div className="w-[800px]">
        <Tabs
          className="w-full"
          size="large"
          tabBarGutter={30}
          defaultActiveKey="1"
          items={items}
          onChange={onChange}
        />
      </div>
    </div>
  );
};

export default FeatureTab;
