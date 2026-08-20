import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Category() {
  const [categoriesdata, setcategoriesdata] = useState({
    name: "",
    slug: "",
    description: "",
    parentCategory: "",
    status: "active",
    imageUrl: "",
    sortOrder: ""
  });

  const navigate = useNavigate();

  async function categorieshitingapi() {
    try {
      const response = await axios.post(
        "http://localhost:3000/category/categorydata",
        categoriesdata
      );

      console.log(response.data);

      if (response.data.success === true) {
        navigate("/allcategory");
      }

    } catch (error) {
      console.log("Category error:", error);
    }
  }

  return (
    <div className="w-full max-w-5xl mx-auto">

      <div className="mb-7">
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
          Add New Category
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Configure category details and display hierarchy.
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 md:p-8">

        <form
          className="space-y-6"
          onSubmit={(e) => {
            e.preventDefault();
            categorieshitingapi();
          }}
        >

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Category Name
              </label>

              <input
                type="text"
                placeholder="e.g. Wireless Audio"
                value={categoriesdata.name}
                onChange={(e) =>
                  setcategoriesdata({
                    ...categoriesdata,
                    name: e.target.value
                  })
                }
                className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50 text-slate-900 outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Slug
              </label>

              <input
                type="text"
                placeholder="e.g. wireless-audio"
                value={categoriesdata.slug}
                onChange={(e) =>
                  setcategoriesdata({
                    ...categoriesdata,
                    slug: e.target.value
                  })
                }
                className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50 text-slate-900 outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
              />
            </div>

          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Category Description
            </label>

            <textarea
              rows="4"
              placeholder="Briefly describe what items belong in this category..."
              value={categoriesdata.description}
              onChange={(e) =>
                setcategoriesdata({
                  ...categoriesdata,
                  description: e.target.value
                })
              }
              className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50 text-slate-900 outline-none resize-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Parent Category
              </label>

              <select
                value={categoriesdata.parentCategory}
                onChange={(e) =>
                  setcategoriesdata({
                    ...categoriesdata,
                    parentCategory: e.target.value
                  })
                }
                className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50 text-slate-900 outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
              >
                <option value="">None (Top Level Category)</option>
                <option value="electronics">Electronics</option>
                <option value="apparel">Apparel</option>
                <option value="home-living">Home & Living</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Status
              </label>

              <select
                value={categoriesdata.status}
                onChange={(e) =>
                  setcategoriesdata({
                    ...categoriesdata,
                    status: e.target.value
                  })
                }
                className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50 text-slate-900 outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
              >
                <option value="active">Active</option>
                <option value="draft">Draft</option>
                <option value="archived">Archived</option>
              </select>
            </div>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Category Image URL
              </label>

              <input
                type="text"
                placeholder="https://images.unsplash.com/..."
                value={categoriesdata.imageUrl}
                onChange={(e) =>
                  setcategoriesdata({
                    ...categoriesdata,
                    imageUrl: e.target.value
                  })
                }
                className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50 text-slate-900 outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Sort Order
              </label>

              <input
                type="number"
                min="0"
                placeholder="0"
                value={categoriesdata.sortOrder}
                onChange={(e) =>
                  setcategoriesdata({
                    ...categoriesdata,
                    sortOrder: e.target.value
                  })
                }
                className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50 text-slate-900 outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
              />
            </div>

          </div>

          <div className="border-t border-slate-200 pt-6">

            <button
              type="submit"
              className="w-full md:w-auto md:min-w-[200px] px-7 py-3.5 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white font-semibold rounded-xl shadow-md hover:shadow-lg active:scale-[0.98] transition-all duration-200"
            >
              Save Category
            </button>

          </div>

        </form>

      </div>
    </div>
  );
}

export default Category;