import React from 'react';
import { useDispatch } from 'react-redux';
import { reactionClicked } from '@/parts/products/productsSlice';

const reactionObj = {
  good: '😀',
  soso: '🤨',
  bad: '🙁',
};

export const UserReactions = ({ product }) => {
  const dispatch = useDispatch();

  const userReactions = Object.entries(reactionObj).map(([reactionName, image]) => (
    <button
      key={reactionName}
      onClick={() => dispatch(reactionClicked({ productId: product.id, reaction: reactionName }))}
      type="button"
      className="reaction-button">
      {image} {product.reactions[reactionName]}
    </button>
  ));

  return <div>{userReactions}</div>;
};
