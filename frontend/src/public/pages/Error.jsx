import { useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Error() {
  const location = useLocation();
  const fromPath = location.state?.from || location.pathname;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col items-center justify-center bg-gray-100 text-gray-800 px-4"
    >
      <h1 className="text-6xl font-bold mb-4">404</h1>
      <h2 className="text-2xl font-semibold mb-2">Page Not Found</h2>
      <p className="text-gray-600 mb-4">
        No match for <code className="bg-gray-200 px-2 py-1 rounded">{fromPath}</code>
      </p>
      <Link
        to="/"
        className="mt-2 inline-block bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded transition"
      >
        Go Home
      </Link>
    </motion.div>
  );
}
