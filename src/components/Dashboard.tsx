import React, { useState } from 'react';
import { useInfiniteQuery } from '@tanstack/react-query';
import axios from 'axios';
import { useThemeStore } from '../store/themeStore';
import CodePanel from './CodePanel';
import InfiniteScroll from 'react-infinite-scroll-component';

const Dashboard: React.FC = () => {
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const { theme } = useThemeStore();

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
    error,
  } = useInfiniteQuery({
    queryKey: ['snippets'],
    queryFn: async ({ pageParam = 1 }) => {
      const response = await axios.get(
        `https://jsonplaceholder.typicode.com/posts?_page=${pageParam}&_limit=10`
      );
      return response.data;
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      // If lastPage has 10 items, assume there's more; otherwise stop
      return lastPage.length === 10 ? allPages.length + 1 : undefined;
    },
    // Optional: keep stale data visible while fetching next page
    placeholderData: (previousData) => previousData,
  });

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  // Flatten all pages into one array for rendering
  const allSnippets = data?.pages.flat() ?? [];

  return (
    <div className={`p-4 min-h-screen ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-white text-black'}`}>
      <h1 className="text-2xl font-bold mb-4">AI Code Snippets Dashboard</h1>
      <button
        onClick={useThemeStore.getState().toggleTheme}
        className="mb-4 p-2 bg-blue-500 text-white rounded"
      >
        Toggle Theme
      </button>

      {isLoading && <p>Loading initial snippets...</p>}

      {isError && <p>Error: {(error as Error)?.message || 'Failed to load'}</p>}

      <InfiniteScroll
        dataLength={allSnippets.length}
        next={fetchNextPage}
        hasMore={hasNextPage ?? false}
        loader={<h4 className="text-center py-4">Loading more snippets...</h4>}
        endMessage={<p className="text-center py-4">No more snippets</p>}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {allSnippets.map((snippet) => (
            <CodePanel
              key={snippet.id}
              snippet={snippet}
              isExpanded={expandedId === snippet.id}
              onToggle={() => toggleExpand(snippet.id)}
            />
          ))}
        </div>
      </InfiniteScroll>

      {isFetchingNextPage && <p className="text-center py-4">Fetching more...</p>}
    </div>
  );
};

export default Dashboard;