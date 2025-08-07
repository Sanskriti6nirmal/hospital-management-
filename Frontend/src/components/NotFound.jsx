import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <section className="bg-light flex items-center justify-center min-h-screen px-4">
      <div className="text-center">
        <h1 className="mb-4 text-7xl font-extrabold text-accent md:text-9xl">
          404
        </h1>
        <p className="mb-4 text-3xl font-bold text-primary md:text-4xl">
          Oops! Page not found.
        </p>
        <p className="mb-6 text-lg font-light text-gray-600">
          Sorry, we can’t find that page. There’s plenty to discover on the
          homepage.
        </p>
        <Link
          to="/"
          className="inline-block bg-accent text-primary font-bold rounded-full px-6 py-2 text-sm hover:bg-primary hover:text-accent transition-colors duration-300"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
};

export default NotFound;
