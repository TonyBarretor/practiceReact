import React from 'react';

interface CodePanelProps {
  snippet: { id: number; title: string; body: string };
  isExpanded: boolean;
  onToggle: () => void;
}

const CodePanel: React.FC<CodePanelProps> = ({ snippet, isExpanded, onToggle }) => {
  return (
    <article
      role="article"
      tabIndex={0}
      className="p-4 border rounded-lg shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer"
      onClick={onToggle}
      onKeyDown={(e) => e.key === 'Enter' && onToggle()}
    >
      <h2 className="text-lg font-semibold">Snippet {snippet.id}: {snippet.title.slice(0, 20)}...</h2>
      <pre className="bg-gray-100 p-2 rounded overflow-auto">{snippet.body}</pre>
      {isExpanded && <p className="mt-2">Detailed Quality Analysis: High (Mock)</p>}
    </article>
  );
};

export default CodePanel;