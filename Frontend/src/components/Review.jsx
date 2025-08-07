import React, { useState, useEffect } from "react";

const Review = () => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(true);
    }, 15000);
    return () => clearTimeout(timer);
  }, []);

  const handleCommentChange = (e) => {
    setComment(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you for your review!`);
    setComment("");
    setRating(0);
    setVisible(false);
  };

  return (
    <>
      {visible && (
        <div className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-50 backdrop-blur-sm z-50">
          <div className="bg-white p-6 rounded-3xl shadow-xl w-full max-w-md">
            <h2 className="text-2xl font-bold mb-2 text-center text-primary">
              Rate Us
            </h2>
            <p className="text-center mb-4 text-gray-600">
              We’d love your feedback!
            </p>

            {/* Star Rating */}
            <div className="flex justify-center mb-4">
              {[...Array(5)].map((_, index) => {
                const starValue = index + 1;
                return (
                  <button
                    key={index}
                    type="button"
                    className={`text-4xl transition duration-300 ${
                      starValue <= (hover || rating)
                        ? "text-yellow-400"
                        : "text-gray-300"
                    }`}
                    onClick={() => setRating(starValue)}
                    onMouseEnter={() => setHover(starValue)}
                    onMouseLeave={() => setHover(0)}
                  >
                    ★
                  </button>
                );
              })}
            </div>

            {/* Comment Box */}
            <form onSubmit={handleSubmit}>
              <textarea
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent mb-4"
                placeholder="Write your comment..."
                rows="4"
                value={comment}
                onChange={handleCommentChange}
                required
              ></textarea>

              {/* Submit Button */}
              <button
                type="submit"
                className="bg-accent text-primary font-bold py-2 px-4 rounded-full w-full hover:bg-primary hover:text-accent transition duration-300"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default Review;
