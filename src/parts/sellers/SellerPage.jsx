import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { selectSellerById } from './sellersSlice';
import { selectAllProducts } from '@/parts/products/productsSlice';

function SellerPage() {
  const { id } = useParams();
  const seller = useSelector((state) => selectSellerById(state, id));
  const allProductsOfSellers = useSelector(selectAllProducts);
  const productsOfSeller = allProductsOfSellers.filter((prod) => prod.seller === id);
  const productsNames = productsOfSeller.map((prod) => <li key={prod.id}>{prod.title}</li>);

  return (
    <div>
      <h2>Seller: {seller.name}</h2>
      <ul>{productsNames}</ul>
    </div>
  );
}

export default SellerPage;
