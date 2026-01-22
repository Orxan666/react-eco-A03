import { useParams } from "react-router-dom";
import products from "../assets/data/products";

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();

  const product = products.find(item => item.id === id);

  if (!product) {
    return <div>Product tapılmadı</div>;
  }

  return (
    <div>
      <img width={250} src={product.imgUrl} alt={product.productName} />
    <h1>{product.productName}</h1>
    </div>
  );
};

export default ProductDetail;
