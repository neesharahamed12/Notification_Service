import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { Pencil, Trash2 } from "lucide-react";
import axios from "@/api/axios";
import Breadcrumb from "../../layout/Breadcrumb";

const Message = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);

  const [filters, setFilters] = useState({
    search: "",
    status: "",
    category: "",
    page: 1,
    perPage: 10,
  });

  const [total, setTotal] = useState(0);
  const totalPages = Math.ceil(total / filters.perPage) || 1;

  const fetchProducts = async () => {
    try {
      const res = await axios.get("/product", { params: filters });
      setProducts(res.data.products || []);
      setTotal(res.data.total || 0);
    } catch (err) {
      toast.error("Error fetching products");
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await axios.get("/categories/all");
      setCategories(res.data.categories || []);
    } catch (err) {
      toast.error("Failed to load categories");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure to delete this product?")) return;
    try {
      await axios.delete(`/product/delete/${id}`);
      toast.success("Product deleted");
      fetchProducts();
    } catch (err) {
      console.error(err);
      toast.error("Delete failed");
    }
  };

  const resetFilters = () => {
    setFilters({
      search: "",
      status: "",
      category: "",
      page: 1,
      perPage: 10,
    });
  };

  useEffect(() => {
    fetchProducts();
  }, [filters]);

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <div>
      {/* Breadcrumb & Actions */}
      <div className="flex justify-between items-center bg-gray-300 py-1 px-4">
        <Breadcrumb />
        <div className="relative">
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600"
          >
            Actions ▾
          </button>
          {showDropdown && (
            <div className="absolute right-0 mt-1 w-32 bg-white shadow border rounded z-10">
              <Link
                to="/admin/product/add"
                className="block px-4 py-2 hover:bg-gray-100"
              >
                Add Product
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="p-4 bg-white shadow space-y-4">
        <div className="flex flex-wrap gap-4">
          <input
            type="text"
            placeholder="Search..."
            className="border px-3 py-2 rounded w-full sm:w-48"
            value={filters.search}
            onChange={(e) =>
              setFilters({ ...filters, search: e.target.value, page: 1 })
            }
          />
          <select
            value={filters.category}
            onChange={(e) =>
              setFilters({ ...filters, category: e.target.value, page: 1 })
            }
            className="border px-3 py-2 rounded w-full sm:w-48"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat._id} value={cat._id}>
                {cat.name}
              </option>
            ))}
          </select>
          <select
            value={filters.status}
            onChange={(e) =>
              setFilters({ ...filters, status: e.target.value, page: 1 })
            }
            className="border px-3 py-2 rounded w-full sm:w-48"
          >
            <option value="">All Status</option>
            <option value="true">Active</option>
            <option value="false">Inactive</option>
          </select>
          <button
            onClick={resetFilters}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="m-4 overflow-x-auto">
        <table className="min-w-full bg-white border shadow">
          <thead className="bg-gray-100">
            <tr>
              <th className="text-left p-2 border">#</th>
              <th className="text-left p-2 border">Category</th>
              <th className="text-left p-2 border">Title</th>
              <th className="text-left p-2 border">Product Code</th>
              <th className="text-left p-2 border">Status</th>
              <th className="text-left p-2 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center p-4">
                  No products found.
                </td>
              </tr>
            ) : (
              products.map((product, i) => (
                <tr key={product._id}>
                  <td className="p-2 border">
                    {(filters.page - 1) * filters.perPage + i + 1}
                  </td>
                  <td className="p-2 border">{product.category?.name || "-"}</td>
                  <td className="p-2 border">{product.title}</td>
                  <td className="p-2 border">{product.product_code}</td>
                  <td className="p-2 border">
                    <span
                      className={`px-2 py-1 rounded text-sm ${
                        product.isActive
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {product.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="p-2 border">
                    <div className="flex gap-2">
                      <Link
                        to={`/admin/product/edit/${product._id}`}
                        className="text-blue-600 hover:underline"
                      >
                        <Pencil size={18} />
                      </Link>
                      <button
                        onClick={() => handleDelete(product._id)}
                        className="text-red-600 hover:underline"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="flex justify-end m-4 space-x-2">
          <button
            disabled={filters.page === 1}
            onClick={() =>
              setFilters({ ...filters, page: filters.page - 1 })
            }
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Prev
          </button>
          <span className="px-4 py-1">
            {filters.page} / {totalPages}
          </span>
          <button
            disabled={filters.page === totalPages}
            onClick={() =>
              setFilters({ ...filters, page: filters.page + 1 })
            }
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default Message;
