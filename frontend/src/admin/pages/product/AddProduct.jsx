import React, { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { toast } from "react-toastify";
import axios from "@/api/axios";
import { useNavigate } from "react-router-dom";
import Breadcrumb from "../../layout/Breadcrumb";
import CreatableSelect from "react-select/creatable";

// const schema = yup.object().shape({
//   category: yup.string().required("Category is required"),
//   title: yup.string().required("Title is required"),
//   product_code: yup.string().required("Product Code is required"),
// });
const schema = yup.object().shape({
  category: yup.string().required("Category is required"),
  title: yup.string().required("Title is required"),
  product_code: yup.string().required("Product Code is required"),
  cost_price: yup.number().required("Cost price is required"),
  selling_price: yup.number().required("Selling price is required"),
  min_selling_price: yup.number().nullable(),
  images: yup
    .mixed()
    .test("required", "At least one image is required", (value) => {
      return value && value.length > 0;
    }),
});

const AddProduct = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [vendors, setVendors] = useState([]);
  // Images show 
  const [previewImages, setPreviewImages] = useState([]);
  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setPreviewImages(files.map(file => URL.createObjectURL(file)));
    // Register images manually if needed
    setValue("images", e.target.files); // if using react-hook-form
  };

  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      isActive: true,
    },
  });

  useEffect(() => {
    axios.get("/categories/all").then((res) => {
      setCategories(res.data.categories || []);
    });
  }, []);

  useEffect(() => {
    axios.get("/vendor/all").then((res) => {
      setVendors(res.data.vendors || []);
    });
  }, []);

  const onSubmit = async (data) => {
    try {
      // await axios.post("/product", data);
      const formData = new FormData();
      formData.append("description", data.description);
      formData.append("fabric", data.fabric);
      formData.append("productDimension", data.productDimension);
      formData.append("border", data.border);
      formData.append("productWeight", data.productWeight);
      formData.append("category", data.category);
      formData.append("vendor", data.vendor);
      formData.append("title", data.title);
      formData.append("product_code", data.product_code);
      formData.append("key", data.key);
      // formData.append("cost_price", data.cost_price);
      // formData.append("selling_price", data.selling_price);
      // formData.append("min_selling_price", data.min_selling_price);
      // formData.append("isActive", data.isActive);
      formData.append("cost_price", Number(data.cost_price));
      formData.append("selling_price", Number(data.selling_price));
      formData.append("min_selling_price", Number(data.min_selling_price || 0));
      formData.append("isActive", data.isActive === "false" ? false : true);


      if (data.images && data.images.length > 0) {
        formData.append("folder", "product");
        for (let i = 0; i < data.images.length; i++) {
          formData.append("images", data.images[i]);
        }
      }
      await axios.post("/product", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      toast.success("Product added successfully!");
      navigate("/admin/product");
    } catch (err) {
      toast.error(err.response?.data?.message || "Error adding product");
    }
  };

  const optionalFields = [
    { key: "description", label: "Description" },
    { key: "fabric", label: "Fabric" },
    { key: "productDimension", label: "Product Dimension" },
    { key: "border", label: "Border" },
    { key: "productWeight", label: "Product Weight" },
  ];

  const categoryOptions = categories.map((cat) => ({
    label: cat.name,
    value: cat._id,
  }));
  const VendorOptions = vendors.map((ven) => ({
    label: ven?.name,
    value: ven?._id,
  }));

  const handleCreateCategory = async (inputValue) => {
    try {
      const response = await axios.post("/categories", {
        name: inputValue,
        status: "Active",
      });
      const newCategory = response.data.category;
      setCategories((prev) => [...prev, newCategory]);
      setValue("category", newCategory._id);
      toast.success("Category created successfully!");
    } catch (error) {
      toast.error(error.response?.data?.message || "Error creating category");
    }
  };
  const handleVendor = async (inputValue) => {
    try {
      const response = await axios.post("/vendor", {
        name: inputValue,
        status: "Active",
      });
      const newVendor = response.data.vendor;
      setVendors((prev) => [...prev, newVendor]);
      setValue("vendor", newVendor._id);
      toast.success("Vendor created successfully!");
    } catch (error) {
      toast.error(error.response?.data?.message || "Error creating vendor");
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center bg-gray-300 py-1 px-4">
        <Breadcrumb />
      </div>

      <div className="m-4 bg-white shadow border border-blue-900">
        <div className="bg-blue-100 p-2">Add Product</div>
        {/* <div className="p-4 w-md m-auto"> */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

          <div className="flex flex-wrap m-10">
            {/* Category Dropdown */}
            <div className=" md:basis-1/2 p-2">
              <label className="block text-sm font-medium">Category *</label>
              <Controller
                name="category"
                control={control}
                render={({ field }) => (
                  <CreatableSelect
                    {...field}
                    options={categoryOptions}
                    isClearable
                    placeholder="Select or create category"
                    onChange={(selectedOption) => {
                      field.onChange(selectedOption ? selectedOption.value : "");
                    }}
                    onCreateOption={async (inputValue) => {
                      await handleCreateCategory(inputValue);
                    }}
                    value={
                      categoryOptions.find(option => option.value === field.value) || null
                    }
                  />
                )}
              />
              {errors.category && (
                <p className="text-red-500 text-sm">{errors.category.message}</p>
              )}
            </div>
            {/* Vendors Dropdown */}
            <div className=" md:basis-1/2 p-2">
              <label className="block text-sm font-medium">Vendors *</label>
              <Controller
                name="vendor"
                control={control}
                render={({ field }) => (
                  <CreatableSelect
                    {...field}
                    options={VendorOptions}
                    isClearable
                    placeholder="Select or create vendor"
                    onChange={(selectedOption) => {
                      field.onChange(selectedOption ? selectedOption.value : "");
                    }}
                    onCreateOption={async (inputValue) => {
                      await handleVendor(inputValue);
                    }}
                    value={
                      VendorOptions.find(option => option.value === field.value) || null
                    }
                  />
                )}
              />
              {errors.vendor && (
                <p className="text-red-500 text-sm">{errors.vendor.message}</p>
              )}
            </div>
            {/* Vendors Dropdown */}
            {/* <div>
              <label className="block text-sm font-medium">Vendors *</label>
              <select {...register("vendor")} className="w-full border px-3 py-2 rounded">
                <option value="">Select Vendor</option>
                {vendors.map((vendor) => (
                  <option key={vendor._id} value={vendor._id}>
                    {vendor.name}
                  </option>
                ))}
              </select>
              {errors.vendor && (
                <p className="text-red-500 text-sm">{errors.vendor.message}</p>
              )}
            </div> */}

            {/* Title */}
            <div className=" md:basis-1/2 p-2">
              <label className="block text-sm font-medium">Title *</label>
              <input
                type="text"
                {...register("title")}
                className="w-full border px-3 py-2 rounded"
              />
              {errors.title && (
                <p className="text-red-500 text-sm">{errors.title.message}</p>
              )}
            </div>

            {/* Product Code */}
            <div className=" md:basis-1/2 p-2">
              <label className="block text-sm font-medium">Product Code *</label>
              <input
                type="text"
                {...register("product_code")}
                className="w-full border px-3 py-2 rounded"
              />
              {errors.product_code && (
                <p className="text-red-500 text-sm">{errors.product_code.message}</p>
              )}
            </div>

            {/* Cost Price */}
            <div className=" md:basis-1/2 p-2">
              <label className="block text-sm font-medium">Cost Price *</label>
              <input
                type="text"
                {...register("cost_price")}
                className="w-full border px-3 py-2 rounded"
              />
              {errors.cost_price && (
                <p className="text-red-500 text-sm">{errors.cost_price.message}</p>
              )}
            </div>

            {/* Selling Price */}
            <div className=" md:basis-1/2 p-2">
              <label className="block text-sm font-medium">Selling Price *</label>
              <input
                type="text"
                {...register("selling_price")}
                className="w-full border px-3 py-2 rounded"
              />
              {errors.selling_price && (
                <p className="text-red-500 text-sm">{errors.selling_price.message}</p>
              )}
            </div>

            {/* Minimum Selling Price */}
            <div className=" md:basis-1/2 p-2">
              <label className="block text-sm font-medium">Minimum Selling Price</label>
              <input
                type="text"
                {...register("min_selling_price")}
                className="w-full border px-3 py-2 rounded"
              />
            </div>

            {/* Key */}
            <div className=" md:basis-1/2 p-2">
              <label className="block text-sm font-medium">Key</label>
              <input
                type="text"
                {...register("key")}
                className="w-full border px-3 py-2 rounded"
              />
            </div>

            {/* Optional Fields */}
            {optionalFields.map(({ key, label }) => (
              <div className=" md:basis-1/2 p-2" key={key}>
                <label className="block text-sm font-medium">{label}</label>
                <input
                  type="text"
                  {...register(key)}
                  className="w-full border px-3 py-2 rounded"
                />
              </div>
            ))}
            {/* Images */}

            <div className="md:basis-1/2 p-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Category Images (you can select multiple)
              </label>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageChange}
                className="w-full border px-3 py-2 rounded focus:outline-none"
              />
              {/* Image Previews */}
              {previewImages.length > 0 && (
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {previewImages.map((src, index) => (
                    <img
                      key={index}
                      src={src}
                      alt={`preview ${index}`}
                      className="w-full h-24 object-cover rounded border"
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Status */}
            <div className=" md:basis-1/2 p-2">
              <label className="block text-sm font-medium">Status</label>
              {/* <select {...register("isActive")} className="w-full border px-3 py-2 rounded">
                <option value={true}>Active</option>
                <option value={false}>Inactive</option>
              </select> */}
              <select {...register("isActive")} className="w-full border px-3 py-2 rounded">
                <option value="true">Active</option>
                <option value="false">Inactive</option>
              </select>
            </div>




            {/* Actions */}
            <div className="w-full flex justify-center p-2 pt-4 space-x-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-blue-600 text-white px-4 py-2 rounded"
              >
                {isSubmitting ? "Saving..." : "Save Product"}
              </button>
              <button
                type="button"
                onClick={() => navigate("/admin/product")}
                className="bg-gray-300 px-4 py-2 rounded"
              >
                Cancel
              </button>
            </div>
          </div>
        </form>
        {/* </div> */}
      </div>
    </div>
  );
};

export default AddProduct;
