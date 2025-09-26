import { Link } from "react-router-dom";

const Authorization = () => {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Welcome to Admin- eShop</h1>
      <p>Browse our latest products.</p>
      <Link to="/product/1" className="text-blue-500 underline">
        View Product
      </Link>
    </div>
  );
};

export default Authorization;
