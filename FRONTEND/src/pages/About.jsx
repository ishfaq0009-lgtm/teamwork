import React from "react";
import { motion } from "framer-motion";
import {
  FaShoppingBag,
  FaTruck,
  FaShieldAlt,
  FaHeadset,
  FaCheckCircle,
  FaArrowRight,
  FaStar,
  FaBoxOpen,
  FaUsers,
  FaGlobe,
  FaHeart,
} from "react-icons/fa";

const About = () => {
  const features = [
    {
      icon: <FaShoppingBag />,
      title: "Quality Products",
      text: "We carefully select quality products to give our customers the best shopping experience.",
    },
    {
      icon: <FaTruck />,
      title: "Fast Delivery",
      text: "Get your favorite products delivered quickly and safely right to your doorstep.",
    },
    {
      icon: <FaShieldAlt />,
      title: "Secure Shopping",
      text: "Your privacy and security are our priority. Shop with confidence every time.",
    },
    {
      icon: <FaHeadset />,
      title: "24/7 Support",
      text: "Our support team is always ready to help you whenever you need assistance.",
    },
  ];

  const stats = [
    {
      number: "10K+",
      title: "Happy Customers",
      icon: <FaUsers />,
    },
    {
      number: "5K+",
      title: "Products",
      icon: <FaBoxOpen />,
    },
    {
      number: "50+",
      title: "Cities Served",
      icon: <FaGlobe />,
    },
    {
      number: "99%",
      title: "Customer Satisfaction",
      icon: <FaStar />,
    },
  ];

  const steps = [
    {
      number: "01",
      title: "Discover Products",
      text: "Explore thousands of products from different categories.",
    },
    {
      number: "02",
      title: "Choose Your Product",
      text: "Compare products and select the one that fits your needs.",
    },
    {
      number: "03",
      title: "Place Your Order",
      text: "Add your favorite products to cart and complete checkout.",
    },
    {
      number: "04",
      title: "Fast Delivery",
      text: "Sit back and receive your order safely at your doorstep.",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 overflow-hidden">

      {/* ================= HERO ================= */}
      <section className="relative min-h-[650px] flex items-center bg-gradient-to-br from-white via-purple-50/50 to-slate-50">

        {/* Background Shapes */}
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-purple-200/40 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-fuchsia-100/50 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-200 bg-purple-50 text-purple-600 text-sm font-medium mb-6">
              <FaHeart />
              More Than Just Shopping
            </div>

            <h1 className="text-5xl md:text-6xl xl:text-7xl font-extrabold leading-tight text-slate-900">
              Your
              <span className="block bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-600 bg-clip-text text-transparent">
                Shopping Journey
              </span>
              Starts Here.
            </h1>

            <p className="mt-6 text-slate-600 text-lg leading-8 max-w-xl">
              We are building a smarter, simpler and more enjoyable shopping
              experience where quality products, great prices and reliable
              service come together.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">

              <button className="group flex items-center gap-3 px-7 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white font-semibold hover:from-purple-700 hover:to-fuchsia-700 transition-all shadow-lg shadow-purple-200">
                Explore Products
                <FaArrowRight className="group-hover:translate-x-1 transition" />
              </button>

              <button className="px-7 py-4 rounded-xl border border-slate-200 bg-white text-slate-700 font-semibold hover:bg-slate-50 hover:border-purple-200 transition shadow-sm">
                Learn More
              </button>

            </div>
          </motion.div>

          {/* RIGHT STORE CARD */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-purple-200/40 blur-3xl rounded-full" />

            <div className="relative rounded-[35px] border border-slate-200 bg-white/80 backdrop-blur-xl p-5 shadow-2xl shadow-slate-200/70">

              <div className="rounded-[25px] bg-white overflow-hidden border border-slate-100">

                {/* Store Header */}
                <div className="p-5 flex items-center justify-between border-b border-slate-100">

                  <div className="flex items-center gap-3">

                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-fuchsia-600 text-white flex items-center justify-center shadow-lg shadow-purple-200">
                      <FaShoppingBag />
                    </div>

                    <div>
                      <p className="font-bold text-slate-900">
                        Our Store
                      </p>

                      <p className="text-xs text-slate-500">
                        Premium Shopping
                      </p>
                    </div>

                  </div>

                  <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center text-purple-600">
                    <FaStar />
                  </div>

                </div>

                {/* Store Content */}
                <div className="p-6">

                  <p className="text-sm text-slate-500">
                    Recommended For You
                  </p>

                  <h3 className="text-2xl font-bold mt-1 text-slate-900">
                    Shop smarter.
                  </h3>

                  <div className="grid grid-cols-3 gap-3 mt-6">

                    <div className="h-28 rounded-2xl bg-purple-50 flex items-center justify-center border border-purple-100">
                      <FaShoppingBag className="text-3xl text-purple-600" />
                    </div>

                    <div className="h-28 rounded-2xl bg-fuchsia-50 flex items-center justify-center border border-fuchsia-100">
                      <FaBoxOpen className="text-3xl text-fuchsia-600" />
                    </div>

                    <div className="h-28 rounded-2xl bg-pink-50 flex items-center justify-center border border-pink-100">
                      <FaStar className="text-3xl text-pink-600" />
                    </div>

                  </div>

                  <div className="mt-5 p-4 rounded-2xl bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white flex items-center justify-between shadow-lg shadow-purple-200">

                    <div>
                      <p className="text-xs text-purple-100">
                        Customer Satisfaction
                      </p>

                      <p className="text-2xl font-bold">
                        99%
                      </p>
                    </div>

                    <FaCheckCircle className="text-3xl" />

                  </div>

                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </section>


      {/* ================= STATS ================= */}
      <section className="relative py-20 bg-slate-50 border-y border-slate-200">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-12">

            <p className="text-purple-600 uppercase tracking-[4px] text-sm font-semibold">
              Our Numbers
            </p>

            <h2 className="text-3xl md:text-4xl font-bold mt-3 text-slate-900">
              Growing With Our Customers
            </h2>

          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">

            {stats.map((item, index) => (

              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group p-7 rounded-2xl border border-slate-200 bg-white hover:bg-purple-50 hover:border-purple-200 transition shadow-sm hover:shadow-lg"
              >

                <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center text-xl group-hover:scale-110 transition">
                  {item.icon}
                </div>

                <h3 className="text-3xl font-extrabold mt-5 text-slate-900">
                  {item.number}
                </h3>

                <p className="text-slate-500 mt-2">
                  {item.title}
                </p>

              </motion.div>

            ))}

          </div>

        </div>
      </section>


      {/* ================= ABOUT STORE ================= */}
      <section className="py-24 bg-white">

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >

            <div className="absolute -top-8 -left-8 w-32 h-32 border border-purple-200 rounded-3xl" />

            <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-purple-100 blur-3xl" />

            <div className="relative rounded-[30px] bg-gradient-to-br from-purple-50 to-fuchsia-50 border border-purple-100 p-8 shadow-xl shadow-purple-100/50">

              <div className="grid grid-cols-2 gap-5">

                <div className="h-52 rounded-3xl bg-white border border-purple-100 flex flex-col items-center justify-center shadow-sm">
                  <FaShoppingBag className="text-5xl text-purple-600 mb-4" />
                  <span className="font-semibold text-slate-800">
                    Smart Shopping
                  </span>
                </div>

                <div className="h-52 rounded-3xl bg-white border border-fuchsia-100 flex flex-col items-center justify-center mt-10 shadow-sm">
                  <FaTruck className="text-5xl text-fuchsia-600 mb-4" />
                  <span className="font-semibold text-slate-800">
                    Fast Delivery
                  </span>
                </div>

                <div className="h-52 rounded-3xl bg-white border border-pink-100 flex flex-col items-center justify-center -mt-5 shadow-sm">
                  <FaShieldAlt className="text-5xl text-pink-600 mb-4" />
                  <span className="font-semibold text-slate-800">
                    Secure Store
                  </span>
                </div>

                <div className="h-52 rounded-3xl bg-white border border-indigo-100 flex flex-col items-center justify-center shadow-sm">
                  <FaHeadset className="text-5xl text-indigo-600 mb-4" />
                  <span className="font-semibold text-slate-800">
                    24/7 Support
                  </span>
                </div>

              </div>

            </div>
          </motion.div>


          {/* RIGHT */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >

            <p className="text-purple-600 font-semibold uppercase tracking-[3px] text-sm">
              About Our Store
            </p>

            <h2 className="text-4xl md:text-5xl font-bold mt-4 leading-tight text-slate-900">
              We Make Online Shopping
              <span className="text-purple-600"> Simple.</span>
            </h2>

            <p className="text-slate-600 leading-8 mt-6">
              Our mission is to create an online marketplace that makes
              shopping convenient, reliable and enjoyable for everyone.
              From discovering products to receiving your order, we focus
              on making every step simple.
            </p>

            <div className="space-y-4 mt-7">

              {[
                "Carefully selected products",
                "Affordable and competitive prices",
                "Fast and reliable delivery",
                "Customer-first support",
              ].map((item, index) => (

                <div
                  key={index}
                  className="flex items-center gap-3"
                >
                  <FaCheckCircle className="text-purple-600 flex-shrink-0" />
                  <span className="text-slate-700">
                    {item}
                  </span>
                </div>

              ))}

            </div>

          </motion.div>

        </div>
      </section>


      {/* ================= WHY CHOOSE US ================= */}
      <section className="py-24 bg-slate-50 border-y border-slate-200">

        <div className="max-w-7xl mx-auto px-6">

          <div className="max-w-2xl mb-14">

            <p className="text-purple-600 uppercase tracking-[3px] text-sm font-semibold">
              Why Choose Us
            </p>

            <h2 className="text-4xl md:text-5xl font-bold mt-4 text-slate-900">
              Everything You Need
              <span className="text-purple-600"> In One Place.</span>
            </h2>

          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {features.map((feature, index) => (

              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group rounded-3xl border border-slate-200 bg-white p-7 hover:-translate-y-2 hover:border-purple-300 hover:shadow-xl hover:shadow-purple-100 transition-all duration-300"
              >

                <div className="w-14 h-14 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center text-2xl group-hover:bg-purple-600 group-hover:text-white transition">
                  {feature.icon}
                </div>

                <h3 className="text-xl font-bold mt-6 text-slate-900">
                  {feature.title}
                </h3>

                <p className="text-slate-500 leading-7 mt-3">
                  {feature.text}
                </p>

                <div className="mt-6 text-purple-600 flex items-center gap-2 text-sm font-semibold">
                  Learn More
                  <FaArrowRight className="group-hover:translate-x-1 transition" />
                </div>

              </motion.div>

            ))}

          </div>

        </div>
      </section>


      {/* ================= HOW IT WORKS ================= */}
      <section className="py-24 bg-white">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center max-w-2xl mx-auto mb-16">

            <p className="text-purple-600 uppercase tracking-[3px] text-sm font-semibold">
              How It Works
            </p>

            <h2 className="text-4xl md:text-5xl font-bold mt-4 text-slate-900">
              Shopping Made
              <span className="text-purple-600"> Easy.</span>
            </h2>

            <p className="text-slate-500 mt-5">
              A simple four-step journey from discovering your product
              to getting it delivered.
            </p>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

            {steps.map((step, index) => (

              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
                className="relative p-7 rounded-3xl border border-slate-200 bg-white hover:border-purple-200 hover:shadow-lg transition"
              >

                <span className="text-5xl font-black text-purple-100">
                  {step.number}
                </span>

                <h3 className="text-xl font-bold mt-5 text-slate-900">
                  {step.title}
                </h3>

                <p className="text-slate-500 leading-7 mt-3">
                  {step.text}
                </p>

              </motion.div>

            ))}

          </div>

        </div>
      </section>


      {/* ================= MISSION ================= */}
      <section className="py-24 bg-slate-50">

        <div className="max-w-5xl mx-auto px-6">

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-[35px] border border-purple-200 bg-gradient-to-br from-purple-50 via-fuchsia-50 to-white p-10 md:p-16 text-center shadow-xl shadow-purple-100/50"
          >

            <div className="absolute -top-24 -right-24 w-64 h-64 bg-purple-200/50 rounded-full blur-3xl" />

            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-fuchsia-200/50 rounded-full blur-3xl" />

            <div className="relative">

              <FaHeart className="mx-auto text-4xl text-purple-600" />

              <h2 className="text-3xl md:text-5xl font-bold mt-6 text-slate-900">
                Our Mission Is Simple
              </h2>

              <p className="text-slate-600 text-lg leading-8 max-w-3xl mx-auto mt-6">
                To connect people with products they love while providing
                a shopping experience that is fast, secure, transparent
                and enjoyable.
              </p>

            </div>

          </motion.div>

        </div>
      </section>


      {/* ================= CTA ================= */}
      <section className="py-24 bg-white">

        <div className="max-w-6xl mx-auto px-6">

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-[35px] bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-600 p-10 md:p-16 shadow-2xl shadow-purple-200"
          >

            <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-3xl" />

            <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-8">

              <div>

                <p className="text-purple-100 font-semibold">
                  START SHOPPING TODAY
                </p>

                <h2 className="text-3xl md:text-5xl font-extrabold mt-3 text-white">
                  Find Something You’ll Love.
                </h2>

                <p className="text-purple-100 mt-4 max-w-xl">
                  Explore our products and discover a better way to shop
                  online.
                </p>

              </div>

              <button className="flex-shrink-0 flex items-center justify-center gap-3 px-7 py-4 rounded-xl bg-white text-purple-700 font-bold hover:bg-slate-100 transition shadow-xl">
                Shop Now
                <FaArrowRight />
              </button>

            </div>

          </motion.div>

        </div>
      </section>


      {/* ================= FOOTER ================= */}
      <div className="border-t border-slate-200 py-8 text-center bg-white">

        <p className="text-slate-500 text-sm">
          © 2026 Your Store. All rights reserved.
        </p>

      </div>

    </div>
  );
};

export default About;