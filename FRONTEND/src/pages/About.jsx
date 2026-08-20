import React from "react";
import { motion } from "framer-motion";
import {
  FaShoppingBag,
  FaTruck,
  FaShieldAlt,
  FaHeadset,
  FaArrowRight,
  FaCheckCircle,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">

      {/* ================= ABOUT SECTION ================= */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">

          <div className="grid items-center gap-14 lg:grid-cols-2">

            {/* ================= LEFT CONTENT ================= */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <p className="text-sm font-bold uppercase tracking-[3px] text-indigo-600">
                About Our Store
              </p>

              <h2 className="mt-4 text-4xl font-black leading-tight text-slate-900 md:text-5xl">
                We Make Online Shopping
                <span className="block text-indigo-600">
                  Simple & Better.
                </span>
              </h2>

              <p className="mt-6 text-lg leading-8 text-slate-600">
                Welcome to our modern e-commerce store, where quality
                products, affordable prices and reliable service come
                together. We are committed to making your online shopping
                experience simple, secure and enjoyable.
              </p>

              <p className="mt-4 leading-7 text-slate-500">
                From discovering the right product to receiving your order
                at your doorstep, we focus on providing a smooth experience
                for every customer.
              </p>

              {/* ================= CHECK LIST ================= */}
              <div className="mt-7 space-y-4">

                {[
                  "High-quality products",
                  "Affordable and competitive prices",
                  "Fast and reliable delivery",
                  "Customer-first support",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3"
                  >
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
                      <FaCheckCircle />
                    </div>

                    <span className="font-medium text-slate-700">
                      {item}
                    </span>
                  </div>
                ))}

              </div>

              {/* ================= BUTTON ================= */}
              <button
                onClick={() => navigate("/about")}
                className="mt-8 flex items-center gap-3 rounded-xl bg-indigo-600 px-7 py-4 font-bold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-1 hover:bg-indigo-700"
              >
                Learn More
                <FaArrowRight />
              </button>
            </motion.div>

            {/* ================= RIGHT SIDE ================= */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >

              {/* Background Glow */}
              <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-indigo-100 blur-3xl" />

              <div className="relative rounded-[2rem] border border-slate-200 bg-slate-50 p-6 shadow-xl">

                <div className="grid grid-cols-2 gap-5">

                  {/* ================= CARD 1 ================= */}
                  <motion.div
                    whileHover={{ y: -8 }}
                    className="flex h-52 flex-col items-center justify-center rounded-3xl border border-indigo-100 bg-white shadow-sm transition hover:shadow-lg"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100 text-2xl text-indigo-600">
                      <FaShoppingBag />
                    </div>

                    <h3 className="mt-4 font-bold text-slate-900">
                      Smart Shopping
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      Easy & Convenient
                    </p>
                  </motion.div>

                  {/* ================= CARD 2 ================= */}
                  <motion.div
                    whileHover={{ y: -8 }}
                    className="mt-8 flex h-52 flex-col items-center justify-center rounded-3xl border border-blue-100 bg-white shadow-sm transition hover:shadow-lg"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-2xl text-blue-600">
                      <FaTruck />
                    </div>

                    <h3 className="mt-4 font-bold text-slate-900">
                      Fast Delivery
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      Safe & Reliable
                    </p>
                  </motion.div>

                  {/* ================= CARD 3 ================= */}
                  <motion.div
                    whileHover={{ y: -8 }}
                    className="-mt-4 flex h-52 flex-col items-center justify-center rounded-3xl border border-purple-100 bg-white shadow-sm transition hover:shadow-lg"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-100 text-2xl text-purple-600">
                      <FaShieldAlt />
                    </div>

                    <h3 className="mt-4 font-bold text-slate-900">
                      Secure Store
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      Safe & Trusted
                    </p>
                  </motion.div>

                  {/* ================= CARD 4 ================= */}
                  <motion.div
                    whileHover={{ y: -8 }}
                    className="flex h-52 flex-col items-center justify-center rounded-3xl border border-pink-100 bg-white shadow-sm transition hover:shadow-lg"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-pink-100 text-2xl text-pink-600">
                      <FaHeadset />
                    </div>

                    <h3 className="mt-4 font-bold text-slate-900">
                      24/7 Support
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      Always Here
                    </p>
                  </motion.div>

                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

    </div>
  );
};

export default About;