// components/Card.js
import React, { useState } from 'react';
import { supabase } from '../client';

const Card = ({ post }) => {
  const [count, setCount] = useState(post.betCount);

  const updateCount = async () => {
    const newCount = count + 1;
    setCount(newCount); // Update local state immediately
    await supabase
      .from('Posts')
      .update({ betCount: newCount })
      .eq('id', post.id);
  };

  return (
    <div className="card">
      <h3>{post.title}</h3>
      <p><strong>Author:</strong> {post.author}</p>
      <p>{post.description}</p>
      <p><strong>Bet Count:</strong> {count}</p>
      <button onClick={updateCount}>Bet</button>
    </div>
  );
};

export default Card;
