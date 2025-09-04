'use client';

import { use } from 'react';
import type { APIRESPONSE } from './useHook';
import { Card, Avatar, Button } from 'antd';
import { UserOutlined, DownloadOutlined } from '@ant-design/icons';

const { Meta } = Card;

export default function PhotoCard({ response }: { response: Promise<APIRESPONSE> }) {
  const data = use(response);

  return (
    <div className="p-4">
      <h1 className="text-xl font-semibold mb-4">Today's Weather</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {data.data.map((item) => (
          <Card
            key={item._id}
            hoverable
            cover={
              <img
                alt={item.title}
                src={item.url}
                className="h-48 w-full object-cover"
              />
            }
            className="rounded-xl border border-gray-200"
            actions={[
              <Button icon={<DownloadOutlined />} type="link" key="download">
                Download
              </Button>,
            ]}
          >
            <Meta
              avatar={
                <Avatar
                  src={item.thumbnailUrl}
                  icon={!item.thumbnailUrl ? <UserOutlined /> : undefined}
                />
              }
              title={item.title}
              description={`Album ID: ${item._id}`}
            />
          </Card>
        ))}
      </div>
    </div>
  );
}
