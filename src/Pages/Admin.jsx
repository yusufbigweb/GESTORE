
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Package,
  Plus,
  ShoppingBag,
  BookOpen,
  GraduationCap,
  Settings,
  Menu,
  X,
  Bell,
  ExternalLink,
  Search,
  Trash2,
} from "lucide-react";
import { Link } from "react-router-dom";

const API_URL = "https://gtstore-api.yusufshaikh00071.workers.dev";

const emptyProduct = {
  category: "ebook",
  title: "",
  description: "",
  regularPrice: "",
  sellingPrice: "",
  buyNowUrl: "",
  coverImage: "",
  status: "draft",
  featured: false,
  author: "",
  pages: "",

  // eBook Demo Pages
  previewImage1: "",
  previewImage2: "",
  previewImage3: "",
  previewImage4: "",

  duration: "",
  lessons: "",
  format: "",
  fileUrl: "",
};

const Admin = () => {
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyProduct);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Fetch products from Cloudflare D1
  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/api/products`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch products");
      }

      const normalizedProducts = (data.products || []).map((product) => ({
        ...product,
        featured: Boolean(product.featured),
        regularPrice: Number(product.regularPrice || 0),
        sellingPrice: Number(product.sellingPrice || 0),
      }));

      setProducts(normalizedProducts);
    } catch (err) {
      console.error("Fetch products error:", err);
      setError(err.message || "Unable to load products.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Products", icon: Package },
    { name: "Add Product", icon: Plus },
    { name: "eBooks", icon: BookOpen },
    { name: "Courses", icon: GraduationCap },
    { name: "Templates", icon: ShoppingBag },
    { name: "Settings", icon: Settings },
  ];

  const stats = [
    {
      title: "Total Products",
      value: products.length,
      icon: Package,
    },
    {
      title: "eBooks",
      value: products.filter((p) => p.category === "ebook").length,
      icon: BookOpen,
    },
    {
      title: "Courses",
      value: products.filter((p) => p.category === "course").length,
      icon: GraduationCap,
    },
    {
      title: "Templates",
      value: products.filter((p) => p.category === "template").length,
      icon: ShoppingBag,
    },
  ];

  // Form input handler
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Add product to Cloudflare D1
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      const newProduct = {
        ...form,
        id: crypto.randomUUID(),
        regularPrice: Number(form.regularPrice),
        sellingPrice: Number(form.sellingPrice),
        pages: form.pages ? Number(form.pages) : null,
        lessons: form.lessons ? Number(form.lessons) : null,

        // Convert 4 demo image URLs into JSON
        previewImages: JSON.stringify(
          [
            form.previewImage1,
            form.previewImage2,
            form.previewImage3,
            form.previewImage4,
          ].filter((url) => url.trim() !== "")
        ),
      };

      const response = await fetch(`${API_URL}/api/products`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newProduct),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Product save failed");
      }

      setProducts((prev) => [newProduct, ...prev]);
      setForm(emptyProduct);
      setActiveTab("Products");

      alert("Product saved successfully!");
    } catch (err) {
      console.error("Save product error:", err);
      alert(err.message || "Unable to save product.");
    } finally {
      setSaving(false);
    }
  };

  // Delete product from Cloudflare D1
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/api/products/${encodeURIComponent(id)}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Delete failed");
      }

      setProducts((prev) => prev.filter((product) => product.id !== id));

      alert("Product deleted successfully!");
    } catch (err) {
      console.error("Delete product error:", err);
      alert(err.message || "Unable to delete product.");
    }
  };

  // Search and category filter
  const filteredProducts = products.filter((product) => {
    const matchesSearch = (product.title || "")
      .toLowerCase()
      .includes(search.toLowerCase());

    if (activeTab === "eBooks") {
      return matchesSearch && product.category === "ebook";
    }

    if (activeTab === "Courses") {
      return matchesSearch && product.category === "course";
    }

    if (activeTab === "Templates") {
      return matchesSearch && product.category === "template";
    }

    return matchesSearch;
  });

  // Reusable form field
  const Field = ({ label, name, placeholder, type = "text" }) => (
    <div>
      <label className="mb-2 block text-sm font-medium">
        {label}
      </label>

      <input
        name={name}
        type={type}
        value={form[name] ?? ""}
        onChange={handleChange}
        placeholder={placeholder}
        required
        min={type === "number" ? "0" : undefined}
        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#00382E] dark:border-gray-700 dark:bg-gray-800"
      />
    </div>
  );

  const categoryLabel = (category) =>
    ({
      ebook: "eBook",
      course: "Course",
      template: "Template",
    })[category] || category;

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-950 dark:text-white">

      {/* Mobile Header */}
      <div className="flex items-center justify-between border-b bg-white p-4 dark:border-gray-800 dark:bg-gray-900 lg:hidden">
        <h1 className="text-xl font-extrabold">
          GT<span className="text-[#EDAA90]">Store</span>
          <span className="ml-2 text-xs text-gray-400">ADMIN</span>
        </h1>

        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          aria-label="Toggle sidebar"
        >
          {sidebarOpen ? <X /> : <Menu />}
        </button>
      </div>

      <div className="flex">

        {/* Sidebar */}
        <aside
          className={`fixed inset-y-0 left-0 z-50 w-64 border-r border-gray-200 bg-white p-5 transition-transform dark:border-gray-800 dark:bg-gray-900 lg:static lg:translate-x-0 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <Link to="/" className="mb-10 block text-2xl font-extrabold">
            GT<span className="text-[#EDAA90]">Store</span>

            <p className="mt-1 text-xs font-medium tracking-widest text-gray-400">
              ADMIN PANEL
            </p>
          </Link>

          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
            Menu
          </p>

          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.name}
                  onClick={() => {
                    setActiveTab(item.name);
                    setSidebarOpen(false);
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                    activeTab === item.name
                      ? "bg-[#00382E] text-white"
                      : "text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
                  }`}
                >
                  <Icon size={19} />
                  {item.name}
                </button>
              );
            })}
          </nav>

          <div className="absolute bottom-6 left-5 right-5">
            <Link
              to="/"
              className="flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-600 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
            >
              <ExternalLink size={17} />
              View Store
            </Link>
          </div>
        </aside>

        {/* Mobile Overlay */}
        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          />
        )}

        {/* Main Content */}
        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">

          {/* Topbar */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold">{activeTab}</h2>

              <p className="mt-1 text-sm text-gray-500">
                Manage your GTStore digital products.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                className="rounded-xl border border-gray-200 bg-white p-3 dark:border-gray-700 dark:bg-gray-900"
                aria-label="Notifications"
              >
                <Bell size={19} />
              </button>

              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#00382E] font-bold text-white">
                A
              </div>
            </div>
          </div>

          {/* Loading and Error */}
          {loading && (
            <div className="py-10 text-center text-sm text-gray-500">
              Loading products from database...
            </div>
          )}

          {!loading && error && (
            <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600 dark:border-red-900 dark:bg-red-950/30 dark:text-red-400">
              {error}

              <button
                onClick={fetchProducts}
                className="ml-3 font-bold underline"
              >
                Retry
              </button>
            </div>
          )}

          {/* Dashboard */}
          {activeTab === "Dashboard" && (
            <>
              <div className="mb-7 rounded-2xl bg-[#00382E] p-6 text-white sm:p-8">
                <p className="text-sm text-white/70">Welcome back!</p>

                <h3 className="mt-2 text-2xl font-bold">
                  GTStore Admin Dashboard
                </h3>

                <p className="mt-2 text-sm text-white/70">
                  Manage your eBooks, courses and digital products.
                </p>

                <button
                  onClick={() => setActiveTab("Add Product")}
                  className="mt-5 flex items-center gap-2 rounded-xl bg-[#EDAA90] px-5 py-3 text-sm font-semibold text-[#00382E]"
                >
                  <Plus size={18} />
                  Add New Product
                </button>
              </div>

              {/* Statistics */}
              <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => {
                  const Icon = stat.icon;

                  return (
                    <div
                      key={stat.title}
                      className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900"
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-gray-500">
                          {stat.title}
                        </p>

                        <Icon size={21} className="text-[#EDAA90]" />
                      </div>

                      <h3 className="mt-4 text-3xl font-bold">
                        {stat.value}
                      </h3>

                      <p className="mt-2 text-xs text-gray-400">
                        Current inventory
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Recent Products */}
              <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900">
                <div className="mb-5 flex items-center justify-between">
                  <h3 className="font-bold">Recent Products</h3>

                  <button
                    onClick={() => setActiveTab("Products")}
                    className="text-sm font-semibold text-[#00745D] dark:text-[#EDAA90]"
                  >
                    View All
                  </button>
                </div>

                {products.length === 0 ? (
                  <p className="py-12 text-center text-sm text-gray-500">
                    No products yet. Add your first product.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {products.slice(0, 5).map((product) => (
                      <div
                        key={product.id}
                        className="flex items-center justify-between gap-3 border-b border-gray-100 py-3 dark:border-gray-800"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={product.coverImage || ""}
                            alt={product.title}
                            className="h-12 w-12 rounded-lg bg-gray-100 object-cover"
                          />

                          <div>
                            <p className="text-sm font-semibold">
                              {product.title}
                            </p>

                            <p className="text-xs text-gray-500">
                              {categoryLabel(product.category)}
                            </p>
                          </div>
                        </div>

                        <span className="text-sm font-semibold">
                          ₹{product.sellingPrice}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}

          {/* Add Product */}
          {activeTab === "Add Product" && (
            <form
              onSubmit={handleSubmit}
              className="mx-auto max-w-4xl space-y-6"
            >
              <div>
                <h3 className="text-xl font-bold">Add New Product</h3>

                <p className="mt-1 text-sm text-gray-500">
                  Enter your digital product details.
                </p>
              </div>

              {/* Product Information */}
              <section className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900 sm:p-6">
                <h4 className="mb-5 font-bold">Product Information</h4>

                <div className="space-y-5">
                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Product Category
                    </label>

                    <select
                      name="category"
                      value={form.category}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm dark:border-gray-700 dark:bg-gray-800"
                    >
                      <option value="ebook">eBook</option>
                      <option value="course">Course</option>
                      <option value="template">Template</option>
                    </select>
                  </div>

                  <Field
                    label="Product Title"
                    name="title"
                    placeholder="Enter product title"
                  />

                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Description
                    </label>

                    <textarea
                      name="description"
                      value={form.description}
                      onChange={handleChange}
                      rows={4}
                      required
                      placeholder="Write product description..."
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm dark:border-gray-700 dark:bg-gray-800"
                    />
                  </div>

                  <Field
                    label="Cover Image URL"
                    name="coverImage"
                    placeholder="https://example.com/image.jpg"
                  />

                  {form.coverImage && (
                    <img
                      src={form.coverImage}
                      alt="Product preview"
                      className="h-36 w-28 rounded-xl border object-cover"
                    />
                  )}
                </div>
              </section>

              {/* Category Specific Fields */}
              <section className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900 sm:p-6">
                <h4 className="mb-5 font-bold">
                  {categoryLabel(form.category)} Details
                </h4>

                <div className="grid gap-5 sm:grid-cols-2">

                  {/* eBook Fields */}
                  {form.category === "ebook" && (
                    <>
                      <Field
                        label="Author"
                        name="author"
                        placeholder="Author name"
                      />

                      <Field
                        label="Number of Pages"
                        name="pages"
                        type="number"
                        placeholder="120"
                      />

                      {/* eBook Demo Pages */}
                      <div className="sm:col-span-2 rounded-xl border border-gray-200 p-5 dark:border-gray-700">
                        <div className="mb-5">
                          <h5 className="font-bold">
                            eBook Demo Pages
                          </h5>

                          <p className="mt-1 text-xs text-gray-500">
                            Add up to 4 sample pages for customers to preview.
                          </p>
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2">
                          {[1, 2, 3, 4].map((number) => (
                            <div key={number}>
                              <label className="mb-2 block text-sm font-medium">
                                Demo Page {number} Image URL
                              </label>

                              <input
                                type="url"
                                name={`previewImage${number}`}
                                value={form[`previewImage${number}`] || ""}
                                onChange={handleChange}
                                placeholder={`https://example.com/page-${number}.jpg`}
                                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#00382E] dark:border-gray-700 dark:bg-gray-800"
                              />

                              {form[`previewImage${number}`] && (
                                <div className="mt-3">
                                  <img
                                    src={form[`previewImage${number}`]}
                                    alt={`Demo Page ${number}`}
                                    className="aspect-[3/4] w-28 rounded-lg border object-cover"
                                    onError={(e) => {
                                      e.currentTarget.style.display = "none";
                                    }}
                                  />

                                  <p className="mt-1 text-xs text-green-600">
                                    Preview URL added
                                  </p>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="sm:col-span-2">
                        <Field
                          label="PDF Download URL"
                          name="fileUrl"
                          placeholder="PDF file URL"
                        />
                      </div>
                    </>
                  )}

                  {/* Course Fields */}
                  {form.category === "course" && (
                    <>
                      <Field
                        label="Course Duration"
                        name="duration"
                        placeholder="10 hours"
                      />

                      <Field
                        label="Total Lessons"
                        name="lessons"
                        type="number"
                        placeholder="25"
                      />

                      <div className="sm:col-span-2">
                        <Field
                          label="Course Access URL"
                          name="fileUrl"
                          placeholder="Course access URL"
                        />
                      </div>
                    </>
                  )}

                  {/* Template Fields */}
                  {form.category === "template" && (
                    <>
                      <Field
                        label="Template Format"
                        name="format"
                        placeholder="Canva, Figma, Notion..."
                      />

                      <div className="sm:col-span-2">
                        <Field
                          label="Download URL"
                          name="fileUrl"
                          placeholder="Template download URL"
                        />
                      </div>
                    </>
                  )}
                </div>
              </section>

              {/* Pricing */}
              <section className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900 sm:p-6">
                <h4 className="mb-5 font-bold">Pricing & Purchase</h4>

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field
                    label="Regular Price (₹)"
                    name="regularPrice"
                    type="number"
                    placeholder="999"
                  />

                  <Field
                    label="Selling Price (₹)"
                    name="sellingPrice"
                    type="number"
                    placeholder="499"
                  />

                  <div className="sm:col-span-2">
                    <Field
                      label="SuperProfile Buy Now URL"
                      name="buyNowUrl"
                      placeholder="https://superprofile.bio/..."
                    />
                  </div>
                </div>
              </section>

              {/* Publishing */}
              <section className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900 sm:p-6">
                <h4 className="mb-5 font-bold">Publishing</h4>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Product Status
                    </label>

                    <select
                      name="status"
                      value={form.status}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm dark:border-gray-700 dark:bg-gray-800"
                    >
                      <option value="draft">Draft</option>
                      <option value="published">Published</option>
                    </select>
                  </div>

                  <label className="flex items-center gap-3 pt-7 text-sm">
                    <input
                      type="checkbox"
                      name="featured"
                      checked={form.featured}
                      onChange={handleChange}
                      className="h-4 w-4 accent-[#00382E]"
                    />

                    Featured Product
                  </label>
                </div>
              </section>

              {/* Buttons */}
              <div className="flex flex-wrap justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setForm(emptyProduct);
                    setActiveTab("Dashboard");
                  }}
                  className="rounded-xl border border-gray-300 px-6 py-3 text-sm font-semibold dark:border-gray-700"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl bg-[#00382E] px-7 py-3 text-sm font-semibold text-white hover:bg-[#00513f] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving ? "Saving..." : "Save Product"}
                </button>
              </div>
            </form>
          )}

          {/* Products List */}
          {["Products", "eBooks", "Courses", "Templates"].includes(activeTab) && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-xl font-bold">{activeTab}</h3>

                <button
                  onClick={() => setActiveTab("Add Product")}
                  className="flex items-center gap-2 rounded-xl bg-[#00382E] px-4 py-3 text-sm font-semibold text-white"
                >
                  <Plus size={17} />
                  Add Product
                </button>
              </div>

              {/* Search */}
              <div className="relative">
                <Search
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  size={18}
                />

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search products..."
                  className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm dark:border-gray-800 dark:bg-gray-900"
                />
              </div>

              {/* Products Table */}
              <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
                <table className="w-full min-w-[650px] text-left text-sm">
                  <thead className="bg-gray-50 dark:bg-gray-800">
                    <tr>
                      <th className="px-5 py-4">Product</th>
                      <th className="px-5 py-4">Category</th>
                      <th className="px-5 py-4">Price</th>
                      <th className="px-5 py-4">Status</th>
                      <th className="px-5 py-4">Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredProducts.map((product) => (
                      <tr
                        key={product.id}
                        className="border-t border-gray-100 dark:border-gray-800"
                      >
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={product.coverImage || ""}
                              alt={product.title}
                              className="h-12 w-10 rounded-lg bg-gray-100 object-cover"
                            />

                            <span className="font-semibold">
                              {product.title}
                            </span>
                          </div>
                        </td>

                        <td className="px-5 py-4">
                          {categoryLabel(product.category)}
                        </td>

                        <td className="px-5 py-4">
                          ₹{product.sellingPrice}
                        </td>

                        <td className="px-5 py-4">
                          <span className="rounded-full bg-gray-100 px-3 py-1 text-xs dark:bg-gray-800">
                            {product.status}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          <button
                            onClick={() => handleDelete(product.id)}
                            className="rounded-lg p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30"
                            aria-label="Delete product"
                          >
                            <Trash2 size={17} />
                          </button>
                        </td>
                      </tr>
                    ))}

                    {filteredProducts.length === 0 && (
                      <tr>
                        <td
                          colSpan="5"
                          className="py-16 text-center text-gray-500"
                        >
                          No products found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Settings */}
          {activeTab === "Settings" && (
            <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
              <h3 className="font-bold">Admin Settings</h3>

              <p className="mt-2 text-sm text-gray-500">
                Settings will be configured in a future step.
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Admin;
