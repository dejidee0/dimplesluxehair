"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ChevronDown, SlidersHorizontal } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import { supabase } from "../../lib/supabase";

const textureOptions = ["All textures", "Body Wave", "Wavy", "Curly", "Straight"];

export default function ProductsPage() {
  const params = useSearchParams();
  const router = useRouter();
  const [categories, setCategories] = useState([]);
  const [categoriesLoaded, setCategoriesLoaded] = useState(false);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categorySlug, setCategorySlug] = useState(params.get("category") || "");
  const [texture, setTexture] = useState(params.get("texture") || "");
  const [sort, setSort] = useState("newest");

  useEffect(() => {
    setCategorySlug(params.get("category") || "");
    setTexture(params.get("texture") || "");
  }, [params]);

  useEffect(() => {
    supabase
      .from("categories")
      .select("id, name, slug, parent_id, sort_order")
      .eq("is_active", true)
      .order("sort_order")
      .then(({ data }) => {
        setCategories(data || []);
        setCategoriesLoaded(true);
      });
  }, []);

  // Top level categories
  const topLevelCategories = useMemo(
    () => categories.filter((category) => !category.parent_id),
    [categories]
  );

  // Active category object (only categories that are switched on in the admin)
  const activeCategory = useMemo(
    () => (categorySlug ? categories.find((c) => c.slug === categorySlug) || null : null),
    [categories, categorySlug]
  );

  // Determine active parent category if a subcategory is selected
  const activeParentCategory = useMemo(() => {
    if (!activeCategory) return null;
    if (!activeCategory.parent_id) return activeCategory;
    return categories.find((c) => c.id === activeCategory.parent_id) || null;
  }, [categories, activeCategory]);

  useEffect(() => {
    let active = true;
    async function loadProducts() {
      setLoading(true);
      if (categorySlug && !categoriesLoaded) return; // wait until we know which categories exist

      // Fetch all active products with full details
      const { data, error } = await supabase
        .from("products")
        .select("*, category:categories!products_category_id_fkey(name, slug, parent_id), images:product_images(id, image_url, alt_text, is_primary, sort_order, is_video)")
        .eq("is_active", true)
        .order("created_at", { ascending: false })
        .limit(60);

      if (!active) return;
      if (error || !data) {
        setProducts([]);
        setLoading(false);
        return;
      }

      let filtered = [...data];

      // Strict category filtering: a product shows only under the category
      // (or sub-category) it is saved in, so e.g. curly crochet never leaks into Curly Bundles.
      if (categorySlug) {
        if (activeCategory) {
          const childIds = categories.filter((c) => c.parent_id === activeCategory.id).map((c) => c.id);
          const ids = new Set([activeCategory.id, ...childIds]);
          filtered = filtered.filter((p) => ids.has(p.category_id) || ids.has(p.subcategory_id));
        }
        // An old link to a retired category falls back to showing all hair.
      }

      // Texture filter
      if (texture && texture !== "All textures") {
        filtered = filtered.filter((p) =>
          (p.textures || []).some((t) => t?.toLowerCase().includes(texture.toLowerCase())) ||
          p.name?.toLowerCase().includes(texture.toLowerCase())
        );
      }

      // Sort
      if (sort === "price-low") {
        filtered.sort((a, b) => (Number(a.price) || 0) - (Number(b.price) || 0));
      } else if (sort === "price-high") {
        filtered.sort((a, b) => (Number(b.price) || 0) - (Number(a.price) || 0));
      } else if (sort === "name") {
        filtered.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
      } else {
        filtered.sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0));
      }

      setProducts(filtered);
      setLoading(false);
    }

    loadProducts();
    return () => {
      active = false;
    };
  }, [categorySlug, texture, sort, categoriesLoaded, activeCategory, categories]);

  const selectCategory = (slug) => {
    setCategorySlug(slug);
    const query = new URLSearchParams();
    if (slug) query.set("category", slug);
    if (texture) query.set("texture", texture);
    router.push(query.toString() ? `/products?${query.toString()}` : "/products");
  };

  const selectTexture = (opt) => {
    const val = opt === "All textures" ? "" : opt;
    setTexture(val);
    const query = new URLSearchParams();
    if (categorySlug) query.set("category", categorySlug);
    if (val) query.set("texture", val);
    router.push(query.toString() ? `/products?${query.toString()}` : "/products");
  };

  const reset = () => {
    setCategorySlug("");
    setTexture("");
    router.push("/products");
  };


  return (
    <div className="min-h-screen bg-white text-black">
      <Navbar />
      <main>
        {/* Header Hero Banner */}
        <section className="border-b border-black bg-black py-12 text-white sm:py-16">
          <div className="luxe-shell">
            <p className="text-[0.62rem] font-black uppercase tracking-[0.22em] text-[#ff5da6]">
              {activeCategory ? `The collection / ${activeCategory.name}` : "The live collection"}
            </p>
            <h1 className="luxe-display mt-3 text-[clamp(2.8rem,6.5vw,6rem)] text-white">
              {activeCategory ? activeCategory.name : "Shop all hair."}
            </h1>
            <p className="mt-4 max-w-xl text-sm font-medium leading-6 text-white/65 sm:text-base">
              Explore our live 100% human hair bundles and crochet hair. Sourced ethically for luxury movement and seamless installs.
            </p>
          </div>
        </section>

        {/* Filter Navigation Bar */}
        <section className="border-b border-black/10 bg-[#f7f7f7] py-4 sm:py-6">
          <div className="luxe-shell space-y-3 sm:space-y-4">
            {/* Primary Category Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2" aria-label="Product categories">
              <button
                onClick={() => selectCategory("")}
                className={`min-h-10 px-3 py-2 text-[0.58rem] font-black uppercase tracking-[0.1em] transition sm:px-4 sm:text-[0.62rem] sm:tracking-[0.14em] ${
                  !activeCategory
                    ? "bg-[#ff1783] text-black shadow-sm"
                    : "border border-black/15 bg-white text-black hover:border-black"
                }`}
              >
                All hair
              </button>
              {topLevelCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => selectCategory(cat.slug)}
                  className={`min-h-10 px-3 py-2 text-[0.58rem] font-black uppercase tracking-[0.1em] transition sm:px-4 sm:text-[0.62rem] sm:tracking-[0.14em] ${
                    activeParentCategory?.slug === cat.slug
                      ? "bg-[#ff1783] text-black shadow-sm"
                      : "border border-black/15 bg-white text-black hover:border-black"
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Refine by Texture & Sort */}
            <div className="flex flex-col gap-3 border-t border-black/10 pt-3 sm:flex-row sm:items-center sm:justify-between sm:border-0 sm:pt-2">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-x-3 sm:gap-y-2" aria-label="Texture filters">
                <span className="mr-1 inline-flex items-center gap-1.5 text-[0.58rem] font-black uppercase tracking-[0.12em] text-black/50">
                  <SlidersHorizontal size={13} /> Texture:
                </span>
                {textureOptions.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => selectTexture(opt)}
                    className={`min-h-9 rounded-full border px-3 py-1.5 text-[0.7rem] transition ${
                      (opt === "All textures" && !texture) || texture === opt
                        ? "border-black bg-black font-black text-white"
                        : "border-black/10 bg-white font-semibold text-black/60 hover:border-black/30 hover:text-black"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-3 sm:shrink-0">
                <label className="flex w-full items-center justify-between gap-2 text-[0.62rem] font-black uppercase tracking-[0.12em] text-black/60 sm:w-auto sm:justify-start">
                  Sort:
                  <span className="relative">
                    <select
                      value={sort}
                      onChange={(e) => setSort(e.target.value)}
                      className="min-h-10 appearance-none border border-black/15 bg-white px-3 py-1 pr-8 text-[0.68rem] font-black uppercase text-black outline-none focus:border-[#ff1783] sm:border-x-0 sm:border-t-0 sm:border-b-2 sm:bg-transparent sm:px-0 sm:pr-6"
                    >
                      <option value="newest">Newest drops</option>
                      <option value="price-low">Price: low to high</option>
                      <option value="price-high">Price: high to low</option>
                      <option value="name">Alphabetical (A–Z)</option>
                    </select>
                    <ChevronDown size={14} className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2" />
                  </span>
                </label>
              </div>
            </div>
          </div>
        </section>

        {/* Products Grid & Results Section */}
        <section className="luxe-shell py-10 sm:py-14">
          <div className="flex items-center justify-between pb-6">
            <p className="text-xs font-black uppercase tracking-[0.14em] text-black/50">
              {loading ? "Scanning live catalogue..." : `${products.length} ${products.length === 1 ? "product" : "products"} available`}
            </p>
            {(categorySlug || texture) && (
              <button
                onClick={reset}
                className="text-[0.62rem] font-black uppercase tracking-[0.14em] text-[#ff1783] underline underline-offset-4 hover:text-black"
              >
                Clear all filters
              </button>
            )}
          </div>

          {loading ? (
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
                <div key={item} className="animate-pulse">
                  <div className="aspect-[4/5] bg-[#ededed]" />
                  <div className="mt-4 h-4 w-3/4 bg-[#ededed]" />
                  <div className="mt-3 h-3 w-1/3 bg-[#ededed]" />
                </div>
              ))}
            </div>
          ) : products.length > 0 ? (
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="border-2 border-dashed border-black/20 p-12 text-center">
              <p className="text-3xl font-black uppercase tracking-tight">No products match this exact filter.</p>
              <p className="mx-auto mt-3 max-w-md text-sm text-black/60">
                Try selecting &ldquo;All hair&rdquo; to browse every live in-stock piece, or reach out to our Concierge for custom sourcing.
              </p>
              <div className="mt-6 flex justify-center gap-3">
                <button onClick={reset} className="luxe-button">
                  View all hair
                </button>
                <Link href="/concierge" className="luxe-button-quiet">
                  Custom concierge order
                </Link>
              </div>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}
