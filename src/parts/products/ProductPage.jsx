import { selectProductById } from '@/parts/products/productsSlice';
import { SellerOfProd } from '@/parts/products/SellerOfProd';
import { UserReactions } from '@/parts/products/UserReactions';
import { useSelector } from 'react-redux';
import { useParams, Link } from 'react-router-dom';

function ProductPage() {
  const { id } = useParams();

  const product = useSelector((state)=>selectProductById(state, id));

  if (!product) {
    return <p>No such product</p>;
  }

  return (
    <div>
      <h2>{product.title}</h2>
      <SellerOfProd sellerId={product.seller}/>
      <p>{product.desc}</p>
      <p>Price: {product.price}</p>
      <p>Amount: {product.amount}</p>

      <UserReactions product={product} />
      
      <Link to={`/editProduct/${product.id}`} className="link-btn" >edit</Link>
    </div>
  );
}

export default ProductPage;
