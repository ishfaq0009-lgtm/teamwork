import React from "react";
import { motion } from "framer-motion";
import {
  FaShoppingBag,
  FaTruck,
  FaShieldAlt,
  FaHeadset,
  FaArrowRight,
  FaStar,
  FaHeart,
  FaBolt,
  FaBoxOpen,
  FaCheckCircle,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const categories = [
    {
      name: "Electronics",
      image:
        "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=700&q=80",
    },
    {
      name: "Fashion",
      image:
        "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=700&q=80",
    },
    {
      name: "Shoes",
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80",
    },
    {
      name: "Accessories",
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80",
    },
  ];

  const products = [
    {
      name: "Premium Smart Watch",
      price: "$89.99",
      oldPrice: "$119.99",
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80",
    },
    {
      name: "Wireless Headphones",
      price: "$59.99",
      oldPrice: "$79.99",
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=80",
    },
    {
      name: "Running Sneakers",
      price: "$74.99",
      oldPrice: "$99.99",
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80",
    },
  ];

  const features = [
    {
      icon: <FaTruck />,
      title: "Fast Delivery",
      text: "Quick and reliable delivery directly to your doorstep.",
    },
    {
      icon: <FaShieldAlt />,
      title: "Secure Payment",
      text: "Your payment information is protected and secure.",
    },
    {
      icon: <FaHeadset />,
      title: "24/7 Support",
      text: "Our professional support team is always ready to help.",
    },
    {
      icon: <FaBoxOpen />,
      title: "Quality Products",
      text: "Premium products from trusted sellers and brands.",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900">

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-indigo-50">

        {/* Background Shapes */}
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-indigo-200/30 blur-3xl" />

        <div className="absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-blue-200/30 blur-3xl" />

        <div className="relative mx-auto grid min-h-[680px] max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-2">

          {/* HERO CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >

            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-4 py-2 text-sm font-semibold text-indigo-600 shadow-sm">
              <FaBolt />
              New Collection Available
            </div>

            {/* Heading */}
            <h1 className="max-w-3xl text-5xl font-black leading-tight tracking-tight text-slate-900 sm:text-6xl lg:text-7xl">

              Everything You Need.

              <span className="block text-indigo-600">
                All In One Place.
              </span>

            </h1>

            {/* Description */}
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              Discover premium products, amazing prices and a seamless online
              shopping experience designed especially for you.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-wrap gap-4">

              <button
                onClick={() => navigate("/products")}
                className="group flex items-center gap-3 rounded-xl bg-indigo-600 px-7 py-4 font-bold text-white shadow-lg shadow-indigo-200 transition duration-300 hover:-translate-y-1 hover:bg-indigo-700"
              >
                Explore Products

                <FaArrowRight className="transition group-hover:translate-x-1" />
              </button>

              <button
                onClick={() => navigate("/about")}
                className="rounded-xl border border-slate-200 bg-white px-7 py-4 font-bold text-slate-700 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:text-indigo-600"
              >
                Learn More
              </button>

            </div>

            {/* Stats */}
            <div className="mt-10 flex flex-wrap gap-10">

              <div>
                <h3 className="text-3xl font-black text-slate-900">
                  10K+
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  Happy Customers
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-black text-slate-900">
                  5K+
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  Products
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-black text-slate-900">
                  4.9
                </h3>

                <p className="mt-1 flex items-center gap-1 text-sm text-slate-500">
                  <FaStar className="text-yellow-400" />
                  Customer Rating
                </p>
              </div>

            </div>
          </motion.div>

          {/* HERO IMAGE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9 }}
            className="relative"
          >

            <div className="rounded-[2rem] border border-white bg-white p-3 shadow-2xl shadow-slate-200">

              <img
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1000&q=85"
                alt="Online Shopping"
                className="h-[450px] w-full rounded-[1.5rem] object-cover"
              />

            </div>

            {/* Floating Card */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
              className="absolute -bottom-6 -left-5 rounded-2xl border border-slate-100 bg-white p-5 shadow-xl"
            >

              <div className="flex items-center gap-3">

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-xl text-indigo-600">
                  <FaShoppingBag />
                </div>

                <div>
                  <p className="text-xs text-slate-500">
                    Today's Orders
                  </p>

                  <p className="text-xl font-black text-slate-900">
                    1,250+
                  </p>
                </div>

              </div>

            </motion.div>

          </motion.div>

        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="border-b border-slate-100 bg-white py-16">

        <div className="mx-auto grid max-w-7xl gap-6 px-6 sm:grid-cols-2 lg:grid-cols-4">

          {features.map((item, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              className="rounded-2xl border border-slate-100 bg-slate-50 p-6 transition duration-300 hover:-translate-y-2 hover:bg-white hover:shadow-xl"
            >

              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-100 text-xl text-indigo-600">
                {item.icon}
              </div>

              <h3 className="mb-2 text-lg font-bold text-slate-900">
                {item.title}
              </h3>

              <p className="text-sm leading-6 text-slate-500">
                {item.text}
              </p>

            </motion.div>

          ))}

        </div>
      </section>

      {/* ================= CATEGORIES ================= */}
      <section className="bg-white py-20">

        <div className="mx-auto max-w-7xl px-6">

          <div className="mb-10 flex items-end justify-between">

            <div>
              <p className="mb-2 text-sm font-bold tracking-widest text-indigo-600">
                SHOP BY CATEGORY
              </p>

              <h2 className="text-3xl font-black text-slate-900 sm:text-4xl">
                Explore Categories
              </h2>

              <p className="mt-3 text-slate-500">
                Find everything you need from our popular collections.
              </p>
            </div>

            <button
              onClick={() => navigate("/products")}
              className="hidden items-center gap-2 font-semibold text-indigo-600 sm:flex"
            >
              View All
              <FaArrowRight />
            </button>

          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {categories.map((category, index) => (

              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                onClick={() => navigate("/products")}
                className="group relative h-72 cursor-pointer overflow-hidden rounded-2xl shadow-sm"
              >

                <img
                  src={category.image}
                  alt={category.name}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/10 to-transparent" />

                <div className="absolute bottom-0 left-0 p-6 text-white">

                  <h3 className="text-2xl font-bold">
                    {category.name}
                  </h3>

                  <p className="mt-2 flex items-center gap-2 text-sm text-white/80">
                    Shop Collection
                    <FaArrowRight />
                  </p>

                </div>

              </motion.div>

            ))}

          </div>
        </div>
      </section>

      {/* ================= FEATURED PRODUCTS ================= */}
      <section className="bg-slate-50 py-20">

        <div className="mx-auto max-w-7xl px-6">

          <div className="mb-10">

            <p className="mb-2 text-sm font-bold tracking-widest text-indigo-600">
              TRENDING PRODUCTS
            </p>

            <h2 className="text-3xl font-black text-slate-900 sm:text-4xl">
              Featured Products
            </h2>

            <p className="mt-3 text-slate-500">
              Discover our most popular products.
            </p>

          </div>

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">

            {products.map((product, index) => (

              <motion.div
                key={product.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >

                <div className="relative h-72 overflow-hidden bg-slate-100">

                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  <span className="absolute left-4 top-4 rounded-full bg-indigo-600 px-3 py-1 text-xs font-bold text-white">
                    SALE
                  </span>

                  <button className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-500 shadow-md transition hover:text-red-500">
                    <FaHeart />
                  </button>

                </div>

                <div className="p-6">

                  <div className="mb-3 flex items-center gap-1 text-sm text-yellow-400">
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaStar />

                    <span className="ml-1 text-slate-400">
                      4.9
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900">
                    {product.name}
                  </h3>

                  <div className="mt-4 flex items-center gap-3">

                    <span className="text-2xl font-black text-indigo-600">
                      {product.price}
                    </span>

                    <span className="text-sm text-slate-400 line-through">
                      {product.oldPrice}
                    </span>

                  </div>

                  <button
                    onClick={() => navigate("/products")}
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 py-3 font-semibold text-white transition hover:bg-indigo-600"
                  >
                    <FaShoppingBag />
                    Add to Shopping
                  </button>

                </div>

              </motion.div>

            ))}

          </div>
        </div>
      </section>

      {/* ================= OFFER ================= */}
      <section className="bg-white px-6 py-20">

        <div className="mx-auto max-w-7xl">

          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-indigo-600 to-blue-500 px-8 py-16 text-white shadow-xl sm:px-14">

            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10" />

            <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-white/10" />

            <div className="relative max-w-2xl">

              <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold">
                <FaBolt />
                Limited Time Offer
              </div>

              <h2 className="text-4xl font-black sm:text-5xl">
                Get Up To 50% OFF
              </h2>

              <p className="mt-5 text-lg leading-8 text-indigo-100">
                Upgrade your lifestyle with our latest collection and enjoy
                exclusive deals on selected products.
              </p>

              <button
                onClick={() => navigate("/products")}
                className="mt-8 flex items-center gap-3 rounded-xl bg-white px-7 py-4 font-bold text-indigo-600 transition hover:bg-slate-100"
              >
                Shop Deals
                <FaArrowRight />
              </button>

            </div>
          </div>

        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section className="bg-slate-50 py-20">

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2">

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >

            <p className="mb-3 text-sm font-bold tracking-widest text-indigo-600">
              WHY CHOOSE US
            </p>

            <h2 className="text-4xl font-black leading-tight text-slate-900">
              A Better Way To
              <span className="block text-indigo-600">
                Shop Online.
              </span>
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              We make online shopping simple, secure and enjoyable. From
              carefully selected products to fast delivery, everything is
              designed to give you the best shopping experience.
            </p>

            <div className="mt-7 space-y-4">

              {[
                "Premium quality products",
                "Affordable and competitive prices",
                "Fast and reliable delivery",
                "Secure online shopping",
              ].map((item) => (

                <div
                  key={item}
                  className="flex items-center gap-3"
                >
                  <FaCheckCircle className="text-indigo-600" />

                  <span className="font-medium text-slate-700">
                    {item}
                  </span>
                </div>

              ))}

            </div>

          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >

            <img
              src="https://images.unsplash.com/photo-1607082349566-187342175e2f?auto=format&fit=crop&w=1000&q=85"
              alt="Shopping Experience"
              className="h-[450px] w-full rounded-[2rem] object-cover shadow-xl"
            />

          </motion.div>

        </div>
      </section>

      {/* ================= NEWSLETTER ================= */}
      <section className="bg-white py-20">

        <div className="mx-auto max-w-3xl px-6 text-center">

          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-xl text-indigo-600">
            <FaShoppingBag />
          </div>

          <h2 className="text-3xl font-black text-slate-900 sm:text-4xl">
            Stay Updated
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-slate-500">
            Subscribe to receive the latest products, special offers and
            exclusive discounts.
          </p>

          <div className="mx-auto mt-7 flex max-w-xl flex-col gap-3 sm:flex-row">

            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 rounded-xl border border-slate-200 bg-white px-5 py-4 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />

            <button className="rounded-xl bg-indigo-600 px-7 py-4 font-bold text-white transition hover:bg-indigo-700">
              Subscribe
            </button>

          </div>

        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-slate-900 px-6 py-12 text-white">

        <div className="mx-auto max-w-7xl">

          <div className="grid gap-10 md:grid-cols-3">

            <div>

              <div className="flex items-center gap-3">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600">
                  <FaShoppingBag />
                </div>

                <h2 className="text-2xl font-black">
                  Shop<span className="text-indigo-400">Ease</span>
                </h2>

              </div>

              <p className="mt-5 max-w-md text-sm leading-7 text-slate-400">
                Your trusted destination for quality products, amazing prices
                and a better online shopping experience.
              </p>

            </div>

            <div>

              <h3 className="mb-5 font-bold">
                Quick Links
              </h3>

              <div className="space-y-3 text-sm text-slate-400">

                <p className="cursor-pointer hover:text-white">
                  Home
                </p>

                <p
                  onClick={() => navigate("/products")}
                  className="cursor-pointer hover:text-white"
                >
                  Products
                </p>

                <p
                  onClick={() => navigate("/about")}
                  className="cursor-pointer hover:text-white"
                >
                  About
                </p>

              </div>

            </div>

            <div>

              <h3 className="mb-5 font-bold">
                Support
              </h3>

              <div className="space-y-3 text-sm text-slate-400">

                <p className="cursor-pointer hover:text-white">
                  Contact Us
                </p>

                <p className="cursor-pointer hover:text-white">
                  Privacy Policy
                </p>

                <p className="cursor-pointer hover:text-white">
                  Terms & Conditions
                </p>

              </div>

            </div>

          </div>

          <div className="mt-10 border-t border-white/10 pt-6 text-center text-sm text-slate-500">
            © 2026 ShopEase. All Rights Reserved.
          </div>

        </div>

      </footer>

    </div>
  );
};

export default Home;