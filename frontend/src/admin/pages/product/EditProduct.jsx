import React, { useEffect, useState } from "react";
// import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useParams, useNavigate } from "react-router-dom";
import * as yup from "yup";
import { toast } from "react-toastify";
import axios from "@/api/axios";
import { useForm, useWatch } from "react-hook-form";
import Breadcrumb from "../../layout/Breadcrumb";
const schema = yup.object().shape({
  category: yup.string().required("Category is required"),
  title: yup.string().required("Title is required"),
  product_code: yup.string().required("Product Code is required"),
});

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [newImages, setNewImages] = useState([]);
  const [previewUrls, setPreviewUrls] = useState([]);
  const {
    register,
    handleSubmit,
    reset,
    watch,
    control,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(schema),
  });
  const watchImages = useWatch({ control, name: "images" });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productRes, categoryRes, vendorRes] = await Promise.all([
          axios.get(`/product/${id}`),
          axios.get("/categories/all"),
          axios.get("/vendor/all"),
        ]);

        reset(productRes.data);
        setCategories(categoryRes.data.categories || []);
        setVendors(vendorRes.data.vendors || []);
      } catch (err) {
        toast.error("Error loading data");
        navigate("/admin/product");
      }
    };

    fetchData();
  }, [id, reset, navigate]);

  // delete images 


  //  useEffect(() => {
  //     if (watchImages && watchImages.length > 0) {
  //       const urls = Array.from(watchImages).map((img) => {
  //         if (img instanceof File) {
  //           return URL.createObjectURL(img);
  //         } else if (typeof img === "string") {
  //           return `${import.meta.env.VITE_BASE_URL}/uploads/product/${img}`;
  //         }
  //         return null;
  //       }).filter(Boolean); // Remove nulls
  //       setPreviewUrls(urls);
  //     } else {
  //       setPreviewUrls([]);
  //     }
  //   }, [watchImages]);

  useEffect(() => {
    const urls = [];

    const existingImages = watchImages || [];

    for (const img of existingImages) {
      // ✅ If image is from DB (object with .image)
      if (typeof img === "object" && img?.image) {
        urls.push(`${import.meta.env.VITE_BASE_URL}/uploads/product/${img.image}`);
      }

      // ✅ If image is already just a string (fallback)
      else if (typeof img === "string") {
        urls.push(`${import.meta.env.VITE_BASE_URL}/uploads/product/${img}`);
      }

      // ✅ If image is a new File
      else if (img instanceof File) {
        urls.push(URL.createObjectURL(img));
      }
    }

    // Add new image files
    for (const file of newImages) {
      if (file instanceof File) {
        urls.push(URL.createObjectURL(file));
      }
    }

    setPreviewUrls(urls);

    // Cleanup blob URLs
    return () => {
      urls.forEach((url) => {
        if (url.startsWith("blob:")) URL.revokeObjectURL(url);
      });
    };
  }, [watchImages, newImages]);

 const handleRemoveImage = (index) => {
  const total = [...(watchImages || []), ...newImages];

  const filtered = total.filter((_, i) => i !== index);

  const updatedOld = filtered.filter((img) => typeof img === "string" || (typeof img === "object" && img?.image));
  const updatedNew = filtered.filter((img) => img instanceof File);

  setValue("images", updatedOld);
  setNewImages(updatedNew);

  // Remove preview
  const updatedPreviews = [...previewUrls];
  updatedPreviews.splice(index, 1);
  setPreviewUrls(updatedPreviews);
};


  // const onSubmit = async (data) => {
  //   try {
  //     await axios.put(`/product/${id}`, data);
  //     toast.success("Product updated successfully");
  //     navigate("/admin/product");
  //   } catch (err) {
  //     toast.error(err.response?.data?.message || "Update failed");
  //   }
  // };
  const onSubmit = async (data) => {
    try {
      const formData = new FormData();

      // Append fields
      for (let key in data) {
        formData.append(key, data[key]);
      }
      // Append new images
      if (newImages.length > 0) {
        formData.append("folder", "product");
        Array.from(newImages).forEach(file => {
          formData.append("images", file);
        });
      }

      

      await axios.put(`/product/${id}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      toast.success("Product updated successfully");
      navigate("/admin/product");
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed");
    }
  };
  const optionalFields = [
    { key: "description", label: "Description" },
    { key: "fabric", label: "Fabric" },
    // { key: "pattern", label: "Pattern" },
    { key: "productDimension", label: "Product Dimension" },
    { key: "border", label: "Border" },
    // { key: "design", label: "Design" },
    { key: "productWeight", label: "Product Weight" },
  ];
  // pattern type : printed / zari / embroidery / plain


  return (
    <div>
      <div className="flex justify-between items-center bg-gray-300 py-1 px-4">
        <Breadcrumb />
      </div>

      <div className="m-4 bg-white shadow border border-blue-900">
        <div className="bg-blue-100 p-2">Edit Product</div>
        <div className="p-4 w-md m-auto">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

            {/* Category */}
            <div>
              <label className="block text-sm font-medium">Category *</label>
              <select {...register("category")} className="w-full border px-3 py-2 rounded">
                <option value="">Select Category</option>
                {categories.map((cat) => (
                  <option key={cat._id} value={cat._id}>{cat.name}</option>
                ))}
              </select>
              {errors.category && <p className="text-red-500 text-sm">{errors.category.message}</p>}
            </div>
            {/* Vendors */}
            <div>
              <label className="block text-sm font-medium">Vendor *</label>
              <select {...register("vendor")} className="w-full border px-3 py-2 rounded">
                <option value="">Select Vendor</option>
                {vendors.map((cat) => (
                  <option key={cat._id} value={cat._id}>{cat.name}</option>
                ))}
              </select>
              {errors.category && <p className="text-red-500 text-sm">{errors.vendor.message}</p>}
            </div>

            {/* Title */}
            <div>
              <label className="block text-sm font-medium">Title *</label>
              <input type="text" {...register("title")} className="w-full border px-3 py-2 rounded" />
              {errors.title && <p className="text-red-500 text-sm">{errors.title.message}</p>}
            </div>

            {/* Product Code */}
            <div>
              <label className="block text-sm font-medium">Product Code *</label>
              <input type="text" {...register("product_code")} className="w-full border px-3 py-2 rounded" />
              {errors.product_code && <p className="text-red-500 text-sm">{errors.product_code.message}</p>}
            </div>

            {/* Cost  */}
            <div>
              <label className="block text-sm font-medium">Cost Price *</label>
              <input type="text" {...register("cost_price")} className="w-full border px-3 py-2 rounded" />
              {errors.cost_price && <p className="text-red-500 text-sm">{errors.cost_price.message}</p>}
            </div>

            {/* Selling  */}
            <div>
              <label className="block text-sm font-medium">Selling Price *</label>
              <input type="text" {...register("selling_price")} className="w-full border px-3 py-2 rounded" />
              {errors.selling_price && <p className="text-red-500 text-sm">{errors.selling_price.message}</p>}
            </div>

            {/* Minimum Selling Price  */}
            <div>
              <label className="block text-sm font-medium">Minimum Selling Price </label>
              <input type="text" {...register("min_selling_price")} className="w-full border px-3 py-2 rounded" />
            </div>

            {/* Optional Fields */}
            {/* {["description", "fabric", "pattern", "productDimension", "border", "design", "productWeight"].map((field) => (
              <div key={field}>
                <label className="block text-sm font-medium">{field.replace(/([A-Z])/g, ' $1')}</label>
                <input type="text" {...register(field)} className="w-full border px-3 py-2 rounded" />
              </div>
            ))} */}

            {optionalFields.map(({ key, label }) => (
              <div key={key}>
                <label className="block text-sm font-medium">{label}</label>
                <input
                  type="text"
                  {...register(key)}
                  className="w-full border px-3 py-2 rounded"
                />
              </div>
            ))}
            {/* Upload New Images */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Upload More Images
              </label>
              {/* <input
                type="file"
                multiple
                accept="image/*"
                onChange={(e) => setNewImages(e.target.files)}
                className="w-full border px-3 py-2 rounded focus:outline-none"
              /> */}
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={(e) => {
                  const files = Array.from(e.target.files);
                  setNewImages((prev) => [...prev, ...files]);
                }}
                className="w-full border px-3 py-2 rounded focus:outline-none"
              />
            </div>
            {/* Existing Images */}
            {/* {watch("images")?.length > 0 && (
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">Existing Images</label>
                <div className="grid grid-cols-3 gap-2">
                  {watch("images").map((img, idx) => (
                    <img
                      key={idx}
                      src={`${import.meta.env.VITE_IMAGE_URL}/${img.image}`}
                      alt={`img-${idx}`}
                      className="w-full h-24 object-cover rounded border"
                    />
                  ))}
                </div>
              </div>
            )} */}


            <div className="flex flex-wrap mt-2">
              {previewUrls.map((url, i) => (
                <div key={i} className="relative m-1 group">
                  <img src={url} alt={`preview-${i}`} className="w-20 h-20 object-cover rounded border" />
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(i)}
                    // className="absolute top-0 right-0 cursor-pointer text-white text-xs px-1 rounded-full"
                     className="absolute top-0 right-0 cursor-pointer text-white text-xs px-1  hidden group-hover:block"
                  >
                    ❌
                  </button>
                </div>
              ))}
            </div>

            {/* Status */}
            <div>
              <label className="block text-sm font-medium">Status</label>
              <select {...register("isActive")} className="w-full border px-3 py-2 rounded">
                <option value={true}>Active</option>
                <option value={false}>Inactive</option>
              </select>
            </div>

            {/* Actions */}
            <div className="flex justify-end space-x-2">
              <button type="submit" disabled={isSubmitting} className="bg-blue-600 text-white px-4 py-2 rounded">
                {isSubmitting ? "Updating..." : "Update Product"}
              </button>
              <button type="button" onClick={() => navigate("/admin/product")} className="bg-gray-300 px-4 py-2 rounded">
                Cancel
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default EditProduct;
