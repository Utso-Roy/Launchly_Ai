import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import SkeletonImage from "../../Components/SkeletonImage";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const slides = [
  {
    image: "https://i.ibb.co/C3cR1PF3/pexels-pavel-danilyuk-8294616-1.jpg",
    title: "Discover Next-Gen Tech",
    subtitle: "Explore AI tools, web apps, and mobile innovations daily.",
  },
  {
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=78",
    title: "Launch Your Product Today",
    subtitle: "Showcase your innovations to a global community.",
  },
  {
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1600&q=78",
    title: "Stay Ahead in Technology",
    subtitle: "Follow top-rated tools and trending software launches.",
  },
];

const Slider = () => {
  return (
    <div className="w-full h-[clamp(380px,55svh,560px)]">
      <Swiper
        modules={[A11y, Pagination, Autoplay]}
        spaceBetween={0}
        slidesPerView={1}
        pagination={{ clickable: true }}
        autoplay={window.matchMedia("(prefers-reduced-motion: reduce)").matches ? false : { delay: 6500, pauseOnMouseEnter: true }}
        loop={true}
        className="h-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="w-full h-full relative">
              {/* Image */}
              <SkeletonImage
                src={slide.image}
                alt="" fetchPriority={index === 0 ? "high" : "low"}
                className="w-full h-full object-cover"
              />

              {/* Black Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#101960]/95 via-slate-950/65 to-slate-950/35"></div>

              {/* Text Content */}
              <div className="absolute inset-0 flex items-center max-w-7xl mx-auto px-6 md:px-14">
                <div className="text-white max-w-3xl space-y-4">
                  <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight drop-shadow-md">
                    {slide.title}
                  </h2>
                  <p className="text-sm md:text-lg lg:text-xl drop-shadow">
                    {slide.subtitle}
                  </p>
                  <Link className="hero-action" to="/products">Explore products <ArrowRight size={18} /></Link>
                 
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Slider;
