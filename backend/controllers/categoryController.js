// controllers/categoryController.js
import Category from "../models/Category.js";
import CategoryImage from "../models/CategoryImage.js";
// POST /api/categories
// export const createCategory = async (req, res) => {
//   const { name, status } = req.body;

//   if (!name || !name.trim()) {
//     return res.status(400).json({ message: "Category name is required." });
//   }

//   try {
//     const existingCategory = await Category.findOne({ name: name.trim() });
//     if (existingCategory) {
//       return res.status(409).json({ message: "Category already exists." });
//     }

//     const category = new Category({
//       name: name.trim(),
//       status: status || "Active",
//     });

//     await category.save();

//     return res.status(201).json({
//       message: "Category created successfully",
//       category,
//     });
//   } catch (error) {
//     console.error("Error creating category:", error);
//     return res.status(500).json({ message: "Server error" });
//   }
// };

export const createCategory = async (req, res) => {
  const { name, status } = req.body;

  if (!name || !name.trim()) {
    return res.status(400).json({ message: "Category name is required." });
  }

  try {
    const existingCategory = await Category.findOne({ name: name.trim() });
    if (existingCategory) {
      return res.status(409).json({ message: "Category already exists." });
    }

    const imageFilenames1 = req.files?.map(file => file.filename) || [];

    const category = new Category({
      name: name.trim(),
      status: status || "Active",
      // images: imageFilenames, // store uploaded image names
    });

    await category.save();
    // 
    const imageFilenames = req.files?.map((file, index) => {
      // Get title from form field like images[0][title]
      // const titleField = `images[${index}][title]`;
      // const imageTitle = req.body.images?.[index]?.title || "";

      return {
        category_id: category._id,
        // title: imageTitle,
        image: file.filename,
        isActive: true,
        isDeleted: false,
      };
    });
       if (imageFilenames.length) {
          await CategoryImage.insertMany(imageFilenames);
        }
    // 

    return res.status(201).json({
      message: "Category created successfully",
      category,
    });
  } catch (error) {
    console.error("Error creating category:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

// GET /api/categories
// export const getAllCategories = async (req, res) => {
//   try {
//     const categories = await Category.find().sort({ createdAt: -1 });
//     res.status(200).json(categories);
//   } catch (error) {
//     console.error("Error fetching categories:", error);
//     res.status(500).json({ message: "Server error" });
//   }
// };
// GET /api/categories
export const getCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) return res.status(404).json({ message: "Category not found" });
    res.json(category);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
export const putCategory = async (req, res) => {
  try {
    const updated = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: "Category not found" });
    res.json({ success: true, category: updated });
  } catch (err) {
    res.status(500).json({ message: "Update failed" });
  }
};

// controllers/categoryController.js



// export const getCategories = async (req, res) => {
//   const { search = "", status = "", page = 1, perPage = 5 } = req.query;

//   const query = {};

//   if (search) {
//     query.name = { $regex: search, $options: "i" }; // case-insensitive
//   }

//   if (status) {
//     query.status = status;
//   }

//   try {
//     const total = await Category.countDocuments(query);
//     const categories = await Category.find(query)
//       .skip((page - 1) * perPage)
//       .limit(Number(perPage));

//     res.json({
//       categories,
//       total,
//       page: Number(page),
//       perPage: Number(perPage),
//     });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };

export const getCategories = async (req, res) => {
  const { search = "", status = "", page = 1, perPage = 5 } = req.query;

  const query = {
    isDeleted: false, // ✅ Add this line to exclude soft-deleted entries from the database query
  };

  if (search) {
    query.name = { $regex: search, $options: "i" }; // case-insensitive
  }

  if (status) {
    query.status = status;
  }

  try {
    const total = await Category.countDocuments(query);
    const categories = await Category.find(query)
      .skip((page - 1) * perPage)
      .limit(Number(perPage));

    res.json({
      categories,
      total,
      page: Number(page),
      perPage: Number(perPage),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// controllers/productCategoryController.js
export const softDeleteCategory = async (req, res) => {
  try {
    const { id } = req.params;

    await Category.findByIdAndUpdate(id, {
      isDeleted: true,
    });

    res.json({ success: true, message: "Category deleted" });
  } catch (err) {
    console.error("Soft delete error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Get all categories without pagination
export const getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find({ isDeleted: false });
    res.json({ categories });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const catnew = async (req, res) => {
  //sevice
  //validation
  //token
};


