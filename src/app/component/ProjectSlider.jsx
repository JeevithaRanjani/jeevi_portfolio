import { useEffect, useState } from "react";

const ProjectSlider = ({ images, title }) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 2500);

    return () => clearInterval(interval);
  }, [images]);

  return (
    <div className="relative overflow-hidden rounded-2xl">

      <img
        src={images[current]}
        alt={title}
        className="w-full h-[290px] object-cover transition-all duration-700"
      />

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, index) => (
          <div
            key={index}
            className={`h-2 rounded-full transition-all duration-300 ${
              current === index
                ? "w-8 bg-white"
                : "w-2 bg-white/60"
            }`}
          />
        ))}
      </div>

    </div>
  );
};

export default ProjectSlider;