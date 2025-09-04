'use client';

import { useState, useTransition } from 'react';

const fakeFetch = (page: string) =>
  new Promise<string>((res) =>
    setTimeout(() => res(`This is the ${page} data.`), 1500)
  );

const UseTransition = () => {

  const [currentPage, setCurrentPage] = useState('Home');
  const [pageData, setPageData] = useState('This is the Home data.');
  const [isPending, startTransition] = useTransition();

  const handleNavigation = (page: string) => {
    setCurrentPage(page); // immediate update for UX
    startTransition(async () => {
      const data = await fakeFetch(page); // non-urgent
      setPageData(data);
    });
  };

  return (
    <div className="p-8 space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>

      {/* Navigation */}
      <div className="space-x-4">
        {['Home', 'Reports', 'Settings'].map((page) => (
          <button
            key={page}
            onClick={() => handleNavigation(page)}
            className={`px-4 py-2 rounded ${
              currentPage === page
                ? 'bg-blue-600 text-black'
                : 'bg-gray-200 hover:bg-gray-300'
            }`}
          >
            {page}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="border p-6 rounded shadow bg-white min-h-[100px]">
        {isPending ? (
          <p className="text-gray-400">Loading {currentPage}...</p>
        ) : (
          <p>{pageData}</p>
        )}
      </div>
    </div>
  );
};

export default UseTransition;
