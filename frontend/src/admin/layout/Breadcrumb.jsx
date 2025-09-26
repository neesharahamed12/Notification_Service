import { Link, useLocation } from "react-router-dom";

// Convert slug/kebab-case to Title Case
const formatSegment = (segment) => {
  return segment
    .replace(/-/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
};

const isMongoId = (segment) => /^[a-f0-9]{24}$/.test(segment); // Check for 24-character hex

const Breadcrumb = () => {
  const location = useLocation();
  const pathnames = location.pathname
    .split("/")
    .filter((x) => x && x !== "admin");

  // Remove the last segment if it's a MongoDB ID
  const cleanedPathnames = isMongoId(pathnames[pathnames.length - 1])
    ? pathnames.slice(0, -1)
    : pathnames;

  return (
    <nav className="text-sm text-gray-600" aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center space-x-1">
        <li>
          <Link to="/admin/dashboard" className="text-blue-600 hover:underline">
            Dashboard
          </Link>
          {cleanedPathnames.length > 0 && <span className="mx-1">/</span>}
        </li>
        {cleanedPathnames.map((name, index) => {
          const routeTo = "/admin/" + cleanedPathnames.slice(0, index + 1).join("/");
          const isLast = index === cleanedPathnames.length - 1;
          return (
            <li key={index}>
              {isLast ? (
                <span className="text-gray-800 font-medium">
                  {formatSegment(decodeURIComponent(name))}
                </span>
              ) : (
                <>
                  <Link to={routeTo} className="text-blue-600 hover:underline">
                    {formatSegment(decodeURIComponent(name))}
                  </Link>
                  <span className="mx-1">/</span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumb;
