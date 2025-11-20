import React from 'react';
// import { productAdded } from '@/parts/products/productsSlice';
import { addProduct } from '@/parts/products/productsSlice';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

export const NewProductForm = () => {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [price, setPrice] = useState(0);
  const [amount, setAmount] = useState(0);
  const [sellerId, setSellerId] = useState('');
  const [requestStatus, setRequestStatus] = useState('idle');

  const dispatch = useDispatch();

  const sellers = useSelector((state) => state.sellers);

  const choiceHandle = (e, setValue) => {
    setValue(e.target.value);
  };

  const canBeSaved =
    [title, desc, price, amount, sellerId].every(Boolean) && requestStatus === 'idle';

  // const onSaveProductClick = () => {
  //   if (title && desc && price && amount && sellerId) {
  //     dispatch(productAdded(title, desc, price, amount, sellerId));
  //   }

  //   setTitle('');
  //   setSellerId('');
  //   setDesc('');
  //   setPrice(0);
  //   setAmount(0);
  //   console.log('Добавлен продукт');
  // };

  const onSaveProductClick = async () => {
    if (canBeSaved) {
      try {
        setRequestStatus('in progress');
        await dispatch(addProduct({ title, desc, price, amount, seller: sellerId })).unwrap();

        setTitle('');
        setDesc('');
        setPrice(0);
        setAmount(0);
        setSellerId('');
      } catch (err) {
        console.error('save product err', err);
      } finally {
        setRequestStatus('idle');
      }
    }
  };

  const sellersList = sellers.map((seller) => (
    <option key={seller.id} value={seller.id}>
      {seller.name}
    </option>
  ));

  return (
    <div>
      <h2>Add a New Product</h2>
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
          <label htmlFor="prodSeller">Seller:</label>
          <select id="prodSeller" value={sellerId} onChange={(e) => choiceHandle(e, setSellerId)}>
            <option value="">--Выберите--</option>
            {sellersList}
          </select>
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
};
