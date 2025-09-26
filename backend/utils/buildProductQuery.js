// utils/buildProductQuery.js
export const buildProductQuery = ({ search, category, vendor, status }) => {
  const query = { isDeleted: false };

  if (search) {
    query.title = { $regex: search, $options: "i" };
  }

  if (category) {
    query.category = category;
  }

  if (vendor) {
    query.vendor = vendor;
  }

  if (status === "true" || status === "false") {
    query.isActive = status === "true";
  }

  return query;
};
