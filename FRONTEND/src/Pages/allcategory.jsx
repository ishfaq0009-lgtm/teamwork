import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AllCategory() {
  const [cartgdata, setcartgdata] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:3000/category/createcategorydata")
      .then((response) => {
        console.log(response.data);

        if (response.data.success === true) {
          setcartgdata(response.data.data);
        }
      })
      .catch((error) => {
        console.log("API Error:", error);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-6">

      <div className="mb-8">
        <button
          onClick={() => navigate("/")}
          className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-4 text-base font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:from-blue-700 hover:to-indigo-700 hover:shadow-xl active:scale-95"
        >
          Categories
        </button>

        <h1 className="mt-5 text-3xl font-bold text-gray-800">
          Categories
        </h1>

        <p className="mt-1 text-gray-500">
          Manage all your product categories
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

        {cartgdata.map((eachdata) => (
          <div
            key={eachdata._id}
            className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >

            <div className="h-44 bg-gray-100">
              {eachdata.imageUrl ? (
                <img
                  src={eachdata.imageUrl}
                  alt={eachdata.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-4xl">
                  📁
                </div>
              )}
            </div>

            <div className="p-5">

              <div className="mb-2 flex items-center justify-between">

                <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
                  Category
                </span>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    eachdata.status === "active"
                      ? "bg-green-50 text-green-600"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {eachdata.status}
                </span>

              </div>

              <h2 className="text-xl font-bold text-gray-800">
                {eachdata.name}
              </h2>

              <p className="mt-2 line-clamp-2 text-sm text-gray-500">
                {eachdata.description}
              </p>

              <div className="mt-4 space-y-2 text-sm">

                <p className="text-gray-600">
                  <span className="font-semibold">Slug:</span>{" "}
                  {eachdata.slug}
                </p>

                <p className="text-gray-600">
                  <span className="font-semibold">Parent:</span>{" "}
                  {eachdata.parentCategory || "None"}
                </p>

                <p className="text-gray-600">
                  <span className="font-semibold">Sort Order:</span>{" "}
                  {eachdata.sortOrder}
                </p>

              </div>

              <div className="mt-5 flex gap-3">

                <button
                  type="button"
                  className="flex-1 rounded-lg bg-gray-900 py-2.5 text-sm font-semibold text-white transition hover:bg-gray-700"
                >
                  Update
                </button>

                <button
                  type="button"
                  className="flex-1 rounded-lg bg-red-50 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-100"
                >
                  Delete
                </button>

              </div>

            </div>
          </div>
        ))}

      </div>

    </div>
  );
}

export default AllCategory;