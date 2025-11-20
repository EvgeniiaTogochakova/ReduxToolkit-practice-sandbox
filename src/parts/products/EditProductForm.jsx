import React from 'react';
import { productUpdated, selectProductById } from '@/parts/products/productsSlice';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';

export default function EditProductForm() {
  const { id } = useParams();

  const product = useSelector((state) => selectProductById(state, id));

  const [title, setTitle] = useState(product.title || '');
  const [desc, setDesc] = useState(product.desc || '');
  const [price, setPrice] = useState(product.price || 0);
  const [amount, setAmount] = useState(product.amount || 0);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  if (!product) {
    return <div>Product not found</div>;
  }

  const choiceHandle = (e, setValue) => {
    setValue(e.target.value);
  };

  const onSaveProductClick = () => {
    if (title && desc && price && amount) {
      dispatch(
        productUpdated({
          id: product.id,
          title,
          desc,
          price,
          amount,
        }),
      );

      navigate(`/products/${product.id}`);
    }
  };

  return (
    <div>
      <h2>Edit Product</h2>
      <form>
        <p>
          <label htmlFor="productTitle">Title:</label>
          <input
            id="productTitle"
            name="productTitle"
            value={title}
            onChange={(e) => choiceHandle(e, setTitle)}
          />
        </p>
        <p>
          <label htmlFor="productDesc">Description:</label>
          <input
            id="productDesc"
            name="productDesc"
            value={desc}
            onChange={(e) => choiceHandle(e, setDesc)}
          />
        </p>
        <p>
          <label htmlFor="productPrice">Price:</label>
          <input
            id="productPrice"
            name="productPrice"
            value={price}
            onChange={(e) => choiceHandle(e, setPrice)}
          />
        </p>
        <p>
          <label htmlFor="productAmount">Amount:</label>
          <input
            id="productAmount"
            name="productAmount"
            value={amount}
            onChange={(e) => choiceHandle(e, setAmount)}
          />
        </p>
        <button type="button" onClick={onSaveProductClick}>
          save
        </button>
      </form>
    </div>
  );
}
