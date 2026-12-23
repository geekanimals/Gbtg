'use client';

import { useState } from 'react';
import ArticleCard from '@/components/sections/ArticleCard';
import Button from '@/components/ui/Button';
import Chips from '@/components/ui/Chips';
import Style from '@/components/ui/Style';

const css = `
.article-list{display:grid;gap:32px}
.article-list__more{justify-self:center}
`;

const pageSize = 9;

export default function ArticleList({ articles, categories }) {
  const [category, setCategory] = useState('all');
  const [count, setCount] = useState(pageSize);
  const found = articles.filter((a) => category === 'all' || a.category === category);

  return (
    <div className="article-list">
      <Style id="article-list" css={css} />
      <Chips
        label="Sort by problem"
        options={[{ value: 'all', label: 'All' }, ...categories]}
        value={category}
        onChange={(value) => {
          setCategory(value);
          setCount(pageSize);
        }}
      />
      <div className="grid-3">
        {found.slice(0, count).map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>
      {count < found.length && (
        <div className="article-list__more">
          <Button variant="line" onClick={() => setCount(count + pageSize)}>
            Show more
          </Button>
        </div>
      )}
    </div>
  );
}
