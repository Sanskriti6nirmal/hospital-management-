import React, { useCallback, useEffect, useState } from "react";
import { CgChevronDoubleUp } from "react-icons/cg";

const ScrollToTopButton = () => {
  const [visible, setVisible] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const listenToScroll = useCallback(() => {
    const heightToHidden = 250;
    const winScroll =
      document.body.scrollTop || document.documentElement.scrollTop;

    setVisible(winScroll > heightToHidden);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", listenToScroll);
    return () => window.removeEventListener("scroll", listenToScroll);
  }, [listenToScroll]);

  return (
    <>
      {visible && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 md:bottom-8 md:right-8 flex items-center justify-center w-12 h-12 md:w-12 md:h-12 rounded-full shadow-lg bg-gray-700 hover:bg-gray-800 transition-transform duration-300 z-50"
        >
          <CgChevronDoubleUp className="text-white text-2xl hover:translate-y-[-2px] transition-transform duration-300" />
        </button>
      )}
    </>
  );
};

export default ScrollToTopButton;
