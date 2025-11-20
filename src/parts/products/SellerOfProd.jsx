import { selectSellerById } from '@/parts/sellers/sellersSlice';
import React from 'react';
import { useSelector } from 'react-redux';

export const SellerOfProd = ({ sellerId }) => {
  
  const seller = useSelector((state) => selectSellerById(state, sellerId));

  return <span>by {seller ? seller.name : 'unknown seller'}</span>;
};
