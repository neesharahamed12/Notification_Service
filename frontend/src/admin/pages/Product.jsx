import { useParams } from "react-router-dom";

const Product = () => {
  const { id } = useParams();

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Product Details</h1>
      <p>Product ID: {id}</p>
    </div>
  );
};

export default Product;
