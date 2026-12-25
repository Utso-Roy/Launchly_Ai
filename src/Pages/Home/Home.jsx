import SkeletonImage from "../../Components/SkeletonImage";
import React, { useContext } from "react";
import Slider from "../../Components/BennarSlider/Slider";
import { useQuery } from "@tanstack/react-query";
import { axiosSecure } from "../../Services/products_Api/Featured_Products_Api";
import { useNavigate } from "react-router";
import { FaThumbsUp } from "react-icons/fa";
import { AuthContext } from "../../AuthProvider/AuthProvider";
import { motion } from "framer-motion";
import { GiStarFormation } from "react-icons/gi";
import { IoMdTrendingUp } from "react-icons/io";
import TrendingProducts from "../../Components/Tranding_products/TrendingProducts";
import ExtraSections from "../../Components/ExtraSection/ExtraSections";
import ProductSkeletons from "../../Components/ProductSkeletons";
import MakeFeaturedSection from "../../Utils/MakeFeturedSection/MakeFeturedSection";
import Categories from "../../Components/Categories";
import CouponSlider from "../../Components/CouponSlider/CouponSlider";
import GuidesSection from "../../Components/GuidesSection";
import ReviewSection from "../../Pages/ReviewSection";
import Faq from "../../Components/Faq";
import Statistics from "../../Components/Statistics";
import Contact from "../Contact";
import Container from "../../Container/Container";

const Home = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const {
    data: products = [],
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["featured_products"],
    queryFn: () => axiosSecure("featured_products"),
  });

  const handleUpvote = async (productId) => {
    if (!user) return navigate("/login");
    try {
      await axiosSecure(`featured_products/upvote/${productId}`, {
        method: "PATCH",
        data: { userId: user.uid },
      });
      refetch();
    } catch (error) {
      console.error("Upvote failed:", error);
    }
  };



  const featured = products
    ?.filter((item) => item.isFeatured)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 8);

  return (
    <div>
      {/* Slider */}
      <div className="hero-wrap">
        <h1 className="sr-only">Discover tech products on Launchly</h1>
        <Slider />
      </div>

      {/* Featured Products */}
      <section
        className="my-10 "
      >
        <h2 className="text-3xl flex items-center justify-center  font-bold text-center text-[#101960] dark:text-white mb-8">
          <GiStarFormation color="#f3d60f" />
          Featured Tech Products
        </h2>

        {isLoading ? (
          <Container><ProductSkeletons /></Container>
        ) : (
            <Container>
              
              <div className="grid grid-cols-1  sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {featured.map((product, i) => {
              const isOwner = user?.uid === product.ownerId;
              const hasVoted = product.upvotedUsers.includes(user?.uid);

              return (
                <motion.div
                  key={product._id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -3 }}
                  transition={{ delay: Math.min(i, 5) * 0.04, duration: 0.4, type: "spring" }}
                  className="panel product-card"
                >
                  <SkeletonImage loading="lazy" decoding="async" src={product.image}
                    alt={product.name}
                    className="product-preview mb-4"
                  />
                  <h3 className="font-semibold">
                    <button type="button" className="text-left hover:underline" onClick={() => navigate(`/products/${product._id}`)}>
                      {product.name}
                    </button>
                  </h3>

                  <div className="flex flex-wrap gap-2 my-2">
                    {product.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="text-xs bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white px-2 py-1 rounded"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {user ? (
                    <button
                      disabled={isOwner || hasVoted}
                      onClick={() => handleUpvote(product._id)}
                      className={`mt-3 flex items-center cursor-pointer justify-center gap-2 px-4 py-2 rounded font-semibold transition-colors ${
                        isOwner || hasVoted
                          ? "bg-gray-300 text-gray-600 cursor-not-allowed dark:bg-gray-700 dark:text-gray-400"
                          : "bg-[#21BEDA] text-white hover:bg-[#1ca6c0]"
                      }`}
                    >
                      <FaThumbsUp />
                      {product.votes}
                    </button>
                  ) : (
                    " "
                  )}
                </motion.div>
              );
            })}
          </div>
          </Container>
        )}


        {
          <MakeFeaturedSection></MakeFeaturedSection>
        }
      </section>


      <section
      
        className="my-10 "
      >
        <h2 className="text-3xl flex items-center justify-center  font-bold text-center text-[#101960] dark:text-white mb-8">
          <IoMdTrendingUp size={40} color="#f3d60f" />
          Trending Products
        </h2>
          <TrendingProducts></TrendingProducts>
      </section>
      <section className="my-10">
        <Categories></Categories>
      </section>
      

      <section className="my-10">

        <GuidesSection></GuidesSection>
      </section>

      <section className="my-10 ">
        <ExtraSections></ExtraSections>
      </section>

      <section className="my-10">

        <ReviewSection></ReviewSection>
      </section>

      

      <section>
        <Statistics></Statistics>
      </section>

      <section>

        <Faq></Faq>

      </section>
      <section className="py-10">
        
      <CouponSlider></CouponSlider>
      </section>

      <section>
        <Contact Heading="h2"></Contact>
      </section>
    </div>
  );
};

export default Home;
