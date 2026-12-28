import { useState, useEffect } from "react";

const SlideImage = ({ slides }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

 
  useEffect(() => {
    const timer = setInterval(() => setCurrentSlide((i) => (i + 1) % slides.length), 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return <img src={slides[currentSlide]} alt="Tutorial" />;
};

export default SlideImage;
