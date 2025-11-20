import React, { useEffect } from 'react';
import { NewProductForm } from '@/parts/products/NewProductForm';
import {
  fetchProducts,
  selectAllProducts,
  selectError,
  selectProductStatus,
} from '@/parts/products/productsSlice';
import { SellerOfProd } from '@/parts/products/SellerOfProd';
import { UserReactions } from '@/parts/products/UserReactions';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  return (
    <div className="product-excerpt">
      <h3>{product.title}</h3>
      <SellerOfProd sellerId={product.seller} />
      <p>{product.desc.substring(0, 100)}</p>
      <UserReactions product={product} />
      <Link to={`/products/${product.id}`} className="link-btn">
        view
      </Link>
    </div>
  );
};

export default function ProductsList() {
  const dispatch = useDispatch();

  const products = useSelector(selectAllProducts);
  const status = useSelector(selectProductStatus);
  const error = useSelector(selectError);

  let content;

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  if (status === 'pending') {
    content = <p style={{ color: 'cadetblue' }}>Products list loading ...</p>;
  } else if (status === 'succeded') {
    content = products.map((product) => <ProductCard key={product.id} product={product} />);
  } else if (status === 'failed') {
    content = <div style={{ color: 'red' }}>{error.message}</div>;
  }

  return (
    <div>
      <NewProductForm />
      <div>
        <h2>Products</h2>
        {content}
      </div>
    </div>
  );
}
