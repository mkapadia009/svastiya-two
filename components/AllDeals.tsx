import React, { useState, useEffect } from 'react';
import {
  Building2,
  TrendingUp,
  ChevronLeft,
  ChevronRight,
  Factory,
  AlertCircle,
  Briefcase
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- API Configuration ---
// Set to empty string to use the proxy defined in vite.config.ts
// This resolves CORS and Mixed Content issues by routing /store requests through the local server
const API_BASE_URL = "";
const API_KEY = "pk_4cdd9bbc9919d692ea3d9dc674f20ef04c70e8f55f52baab03b07544cc96a65a";

// --- Types ---
interface Tip {
  title: string;
  description: string;
}

interface CategoryMetadata {
  tips?: Tip[];
  range?: {
    max: number;
    min: number;
  };
}

interface Category {
  id: string;
  name: string;
  description: string;
  handle: string;
  metadata?: CategoryMetadata;
}

interface ProductMetadata {
  title?: string;
  deal_size?: number;
  valuation?: number;
  min_ticket_size?: number;
  progress?: number;
  status?: string;
  promotion_code?: string | string[]; // Can be string or array in some systems, usually string here
  [key: string]: any;
}

interface Company {
  name: string;
  industry?: {
    name: string;
    icon?: string;
  };
}

interface Product {
  id: string;
  title: string;
  metadata: ProductMetadata;
  categories: Category[];
  company: Company;
}

// --- Helpers ---
const formatCurrency = (value?: number) => {
  if (value === undefined || value === null || isNaN(value)) return "N/A";

  if (value >= 10000000) {
    return `₹ ${(value / 10000000).toLocaleString('en-IN', { maximumFractionDigits: 2 })} Cr`;
  } else if (value >= 100000) {
    return `₹ ${(value / 100000).toLocaleString('en-IN', { maximumFractionDigits: 2 })} L`;
  } else {
    return `₹ ${value.toLocaleString('en-IN')}`;
  }
};

const getTagInfo = (code?: string | string[]) => {
  // Normalize code to string if it's an array (taking first element) or ensure it's a string
  const promoCode = Array.isArray(code) ? code[0] : String(code || '');

  if (['10', '11', '12'].includes(promoCode)) {
    return { label: 'Deal Of The Week', className: 'text-red-500 bg-red-500/10 border-red-500/20' };
  }
  if (promoCode === '01') {
    return { label: 'Most Wanted', className: 'text-amber-500 bg-amber-500/10 border-amber-500/20' };
  }
  if (promoCode === '02') {
    return { label: 'Filling Fast', className: 'text-orange-500 bg-orange-500/10 border-orange-500/20' };
  }
  return null;
};

const DealCard = ({ product }: { product: Product }) => {
  const [imgError, setImgError] = useState(false);
  const dealTitle = product.title || product.metadata?.title || "Deal";
  const dealSize = formatCurrency(product.metadata?.deal_size);
  const valuation = formatCurrency(product.metadata?.valuation);
  const ticketSize = formatCurrency(product.metadata?.min_ticket_size);
  const dealType = product.categories?.[0]?.name || "Investment";
  const progress = product.metadata?.progress || 0;

  const tagInfo = getTagInfo(product.metadata?.promotion_code);
  const industryIcon = product.company?.industry?.icon;

  return (
    <a
      href={`http://15.206.223.0:7002/category/dealdetail/${product.id}`}
      target="_blank"
      rel="noopener noreferrer"
      className="bg-accent border border-border/10 dark:border-white/5 rounded-xl overflow-hidden h-full flex flex-col shadow-sm relative hover:shadow-md transition-shadow block"
    >
      <div className="p-6 flex-1">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="bg-primary/10 p-3 rounded-lg shrink-0 w-12 h-12 flex items-center justify-center">
              {industryIcon && !imgError ? (
                <img
                  src={industryIcon}
                  alt={product.company?.industry?.name || "Industry"}
                  className="w-full h-full object-contain"
                  onError={() => setImgError(true)}
                />
              ) : (
                <Building2 className="w-6 h-6 text-primary" />
              )}
            </div>
            <h3 className="text-lg font-medium text-text-primary line-clamp-1 pr-20">{dealTitle}</h3>
          </div>
          {/* Tag on the right side */}
          {tagInfo && (
            <div className={`absolute top-6 right-6 px-3 py-1 rounded-full text-xs font-semibold border ${tagInfo.className}`}>
              {tagInfo.label}
            </div>
          )}
        </div>

        <div className="grid grid-cols-4 gap-4 mb-4">
          <div>
            <div className="text-xs text-text-muted mb-1">Deal Size</div>
            <div className="text-sm font-semibold text-text-primary">{dealSize}</div>
          </div>
          <div>
            <div className="text-xs text-text-muted mb-1">Valuation</div>
            <div className="text-sm font-semibold text-text-primary">{valuation}</div>
          </div>
          <div>
            <div className="text-xs text-text-muted mb-1">Ticket Size</div>
            <div className="text-sm font-semibold text-text-primary">{ticketSize}</div>
          </div>
          <div>
            <div className="text-xs text-text-muted mb-1">Deal Type</div>
            <div className="text-sm font-semibold text-text-primary line-clamp-1" title={dealType}>{dealType}</div>
          </div>
        </div>
      </div>
      <div className="bg-background/50 px-6 py-3 border-t border-border/10 dark:border-white/5">
        <div className="flex justify-between items-center text-xs text-text-muted mb-2">
          <span>Progress</span>
          <span>{progress}% Subscribed</span>
        </div>
        <div className="w-full bg-border/30 dark:bg-white/10 rounded-full h-1.5 overflow-hidden">
          <div
            className="bg-primary h-full rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>
    </a>
  );
};

export const AllDeals: React.FC = () => {
  // Weekly Deals State
  const [weeklyDeals, setWeeklyDeals] = useState<Product[]>([]);
  const [isWeeklyDealsLoading, setIsWeeklyDealsLoading] = useState(true);

  // Carousel State - Responsive
  const [currentDealIndex, setCurrentDealIndex] = useState(0);
  const [dealsPerView, setDealsPerView] = useState(window.innerWidth < 768 ? 1 : 2);

  // Resize listener
  useEffect(() => {
    const handleResize = () => {
      setDealsPerView(window.innerWidth < 768 ? 1 : 2);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Calculate max index safely
  const maxDealIndex = Math.max(0, Math.ceil(weeklyDeals.length / dealsPerView) - 1);

  // Ensure currentDealIndex is valid when maxDealIndex changes (e.g. resize)
  useEffect(() => {
    if (currentDealIndex > maxDealIndex) {
      setCurrentDealIndex(0);
    }
  }, [maxDealIndex, currentDealIndex]);

  // Data State
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [tips, setTips] = useState<Tip[]>([]);

  // Loading & Error State
  const [isCategoriesLoading, setIsCategoriesLoading] = useState(true);
  const [isProductsLoading, setIsProductsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Tips Carousel State
  const [currentTipIndex, setCurrentTipIndex] = useState(0);

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;
  const [hasMore, setHasMore] = useState(true);

  // --- Fetch Weekly Deals (Hot/Featured) ---
  useEffect(() => {
    const fetchWeeklyDeals = async () => {
      try {
        const filters = {
          metadata: {
            status: ["approved"],
            promotion_code: ["10", "11", "12", "01", "02"]
          }
        };

        const params = new URLSearchParams({
          fields: "*,categories.*,company.*,company.industry.*",
          filters: JSON.stringify(filters)
        });

        const response = await fetch(`${API_BASE_URL}/store/filters/product?${params.toString()}`, {
          method: 'GET',
          headers: {
            'x-publishable-api-key': API_KEY,
            'Content-Type': 'application/json'
          }
        });

        if (response.ok) {
          const data = await response.json();
          let dealsList: Product[] = [];

          if (Array.isArray(data)) {
            dealsList = data;
          } else if (data && Array.isArray(data.products)) {
            dealsList = data.products;
          } else if (data && Array.isArray(data.data)) {
            dealsList = data.data;
          }

          setWeeklyDeals(dealsList);
        }
      } catch (err) {
        console.error("Error fetching weekly deals:", err);
      } finally {
        setIsWeeklyDealsLoading(false);
      }
    };

    fetchWeeklyDeals();
  }, []);

  // --- Fetch Categories ---
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/store/product-categories?offset=0&limit=100`, {
          method: 'GET',
          headers: {
            'x-publishable-api-key': API_KEY,
            'Content-Type': 'application/json'
          }
        });

        if (!response.ok) {
          throw new Error(`Failed to fetch categories: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        const fetchedCategories: Category[] = data.product_categories || [];
        setCategories(fetchedCategories);

        if (fetchedCategories.length > 0) {
          setSelectedCategoryId(fetchedCategories[0].id);
          if (fetchedCategories[0].metadata?.tips) {
            setTips(fetchedCategories[0].metadata.tips);
          }
        }
      } catch (err) {
        console.error("Error fetching categories Details:", err);
        setError(err instanceof Error ? err.message : "Unable to load investment categories.");
      } finally {
        setIsCategoriesLoading(false);
      }
    };

    fetchCategories();
  }, []);

  // --- Fetch Products ---
  useEffect(() => {
    if (!selectedCategoryId) return;

    const fetchProducts = async () => {
      setIsProductsLoading(true);
      setError(null);

      const offset = (currentPage - 1) * itemsPerPage;

      try {
        const filters = {
          categories: { id: selectedCategoryId },
          metadata: { status: ["approved", "subscribed", "on_hold"] }
        };

        const params = new URLSearchParams({
          fields: "*,categories.*,company.*",
          limit: itemsPerPage.toString(),
          offset: offset.toString(),
          filters: JSON.stringify(filters)
        });

        const response = await fetch(`${API_BASE_URL}/store/filters/product?${params.toString()}`, {
          method: 'GET',
          headers: {
            'x-publishable-api-key': API_KEY,
            'Content-Type': 'application/json'
          }
        });

        if (!response.ok) {
          throw new Error(`Failed to fetch products: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        console.log("Product API Response:", data);

        let productList: Product[] = [];
        if (Array.isArray(data)) {
          productList = data;
        } else if (data && Array.isArray(data.products)) {
          productList = data.products;
        } else if (data && Array.isArray(data.data)) {
          productList = data.data;
        }

        setProducts(productList);

        if (productList.length < itemsPerPage) {
          setHasMore(false);
        } else {
          setHasMore(true);
        }

      } catch (err) {
        console.error("Error fetching products:", err);
        setError(err instanceof Error ? err.message : "Unable to load deals.");
        setProducts([]);
      } finally {
        setIsProductsLoading(false);
      }
    };

    fetchProducts();
  }, [selectedCategoryId, currentPage]);

  // --- Update Tips when Category Changes ---
  useEffect(() => {
    if (selectedCategoryId && categories.length > 0) {
      const category = categories.find(c => c.id === selectedCategoryId);
      if (category?.metadata?.tips && Array.isArray(category.metadata.tips) && category.metadata.tips.length > 0) {
        setTips(category.metadata.tips);
        setCurrentTipIndex(0);
      } else {
        setTips([]);
      }
    }
  }, [selectedCategoryId, categories]);

  // --- Auto-rotate Tips ---
  useEffect(() => {
    if (tips.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentTipIndex((prev) => (prev + 1) % tips.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [tips.length]);

  // --- Auto-rotate Deals Carousel ---
  useEffect(() => {
    if (weeklyDeals.length === 0) return;
    const timer = setInterval(() => {
      setCurrentDealIndex((prev) => (prev >= maxDealIndex ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, [maxDealIndex, weeklyDeals.length]);

  const handleCategoryChange = (id: string) => {
    if (id === selectedCategoryId) return;
    setSelectedCategoryId(id);
    setCurrentPage(1);
    setHasMore(true);
  };

  return (
    <div className="bg-background min-h-screen pt-20 transition-colors duration-300">

      {/* --- Top Section: Hot Deals (Carousel) --- */}
      <section className="py-10 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-6">
            <h2 className="text-sm font-semibold text-text-muted uppercase tracking-wider">Hot Deals</h2>
          </div>

          <div className="relative">
            {isWeeklyDealsLoading ? (
              <div className="flex gap-6 overflow-hidden">
                <div className="w-full md:w-1/2 h-48 bg-accent animate-pulse rounded-xl"></div>
                <div className="hidden md:block w-1/2 h-48 bg-accent animate-pulse rounded-xl"></div>
              </div>
            ) : weeklyDeals.length > 0 ? (
              <>
                <div className="overflow-hidden">
                  <motion.div
                    className="flex w-full"
                    initial={false}
                    animate={{ x: `-${currentDealIndex * 100}%` }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  >
                    {weeklyDeals.map((product) => (
                      <div key={product.id} className="min-w-full md:min-w-[50%] px-3 flex-shrink-0">
                        <DealCard product={product} />
                      </div>
                    ))}
                    {/* Ghost slide for alignment if needed */}
                    {dealsPerView > 1 && weeklyDeals.length % dealsPerView !== 0 && (
                      <div className="min-w-full md:min-w-[50%] px-3 flex-shrink-0 opacity-0 pointer-events-none"></div>
                    )}
                  </motion.div>
                </div>

                <div className="flex justify-center gap-2 mt-6">
                  {Array.from({ length: maxDealIndex + 1 }).map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentDealIndex(idx)}
                      className={`w-2 h-2 rounded-full transition-colors ${idx === currentDealIndex ? 'bg-primary' : 'bg-border dark:bg-white/20'
                        }`}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center text-text-muted py-10 bg-accent rounded-xl border border-border/10 dark:border-white/5">
                No hot deals at the moment.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* --- Filters (Categories) --- */}
      <section className="border-t border-border/10 dark:border-white/5 py-6">
        <div className="max-w-7xl mx-auto px-4">
          {isCategoriesLoading ? (
            <div className="flex gap-3 overflow-x-auto pb-2">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="h-9 w-24 bg-accent animate-pulse rounded-full flex-shrink-0"></div>
              ))}
            </div>
          ) : (
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide no-scrollbar" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => handleCategoryChange(category.id)}
                  className={`flex-shrink-0 px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors border ${selectedCategoryId === category.id
                    ? 'bg-primary/10 border-primary text-primary'
                    : 'bg-accent border-border/10 dark:border-white/5 text-text-secondary hover:border-text-muted'
                    }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* --- Tips Carousel --- */}
      {tips.length > 0 && (
        <section className="px-4 py-2">
          <div className="max-w-7xl mx-auto">
            <div className="bg-primary/10 dark:bg-[#1C2B2B] border border-primary/20 rounded-xl px-6 py-4 relative h-16 flex items-center overflow-hidden">
              <AnimatePresence mode='wait'>
                <motion.div
                  key={currentTipIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-x-6 flex flex-col justify-center"
                >
                  <div className="text-primary font-medium text-sm mb-0.5">{tips[currentTipIndex].title}</div>
                  <div className="text-text-secondary text-xs truncate">{tips[currentTipIndex].description}</div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>
      )}

      {/* --- All Deals List --- */}
      <section className="py-10 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Desktop Table Header */}
          <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-3 bg-accent/50 text-xs font-semibold text-text-muted uppercase tracking-wider rounded-t-lg">
            <div className="col-span-4">Deal</div>
            <div className="col-span-2">Deal Size</div>
            <div className="col-span-2">Valuation</div>
            <div className="col-span-2">Min Ticket Size</div>
            <div className="col-span-2">Progress</div>
          </div>

          <div className="space-y-4 md:space-y-0 min-h-[300px]">
            {isProductsLoading ? (
              Array.from({ length: 5 }).map((_, idx) => (
                <div key={idx} className="bg-accent border border-border/10 dark:border-white/5 rounded-xl p-5 md:px-6 md:py-4 md:grid md:grid-cols-12 md:gap-4 md:items-center animate-pulse">
                  <div className="col-span-4 h-6 bg-border/20 dark:bg-white/5 rounded w-3/4 mb-2 md:mb-0"></div>
                  <div className="col-span-2 h-5 bg-border/20 dark:bg-white/5 rounded w-1/2 mb-2 md:mb-0"></div>
                  <div className="col-span-2 h-5 bg-border/20 dark:bg-white/5 rounded w-1/2 mb-2 md:mb-0"></div>
                  <div className="col-span-2 h-5 bg-border/20 dark:bg-white/5 rounded w-1/2 mb-2 md:mb-0"></div>
                  <div className="col-span-2 h-5 bg-border/20 dark:bg-white/5 rounded w-3/4"></div>
                </div>
              ))
            ) : error ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <AlertCircle className="w-10 h-10 text-red-500 mb-4" />
                <h3 className="text-lg font-medium text-text-primary mb-2">Error Loading Deals</h3>
                <p className="text-text-muted max-w-md mx-auto mb-6">{error}</p>
                <button
                  onClick={() => window.location.reload()}
                  className="bg-primary text-background dark:text-accent px-4 py-2 rounded-md text-sm font-medium"
                >
                  Retry
                </button>
              </div>
            ) : products.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center border border-dashed border-border/20 rounded-xl">
                <Briefcase className="w-10 h-10 text-text-muted mb-4 opacity-50" />
                <p className="text-text-muted">No active deals found in this category.</p>
              </div>
            ) : (
              products.map((product, index) => {
                const dealTitle = product.title || product.metadata?.title || "Deal";
                const dealSize = formatCurrency(product.metadata?.deal_size);
                const valuation = formatCurrency(product.metadata?.valuation);
                const minTicket = formatCurrency(product.metadata?.min_ticket_size);
                const progress = product.metadata?.progress || 0;

                const status = product.metadata?.status;
                const showOverlay = status === 'on_hold' || status === 'subscribed';
                const overlayLabel = status === 'on_hold' ? 'On Hold' : 'Subscribed';
                const isLastItem = index === products.length - 1;

                return (
                  <a
                    key={product.id}
                    href={`http://15.206.223.0:7002/category/dealdetail/${product.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`bg-accent md:bg-transparent border border-border/10 dark:border-white/5 md:border-0 ${!isLastItem ? 'md:border-b' : ''} md:rounded-none rounded-xl p-5 md:px-6 md:py-4 md:grid md:grid-cols-12 md:gap-4 md:items-center hover:bg-accent/50 transition-colors group relative overflow-hidden block`}
                  >
                    {/* Status Overlay */}
                    {showOverlay && (
                      <div className="absolute inset-0 z-10 bg-background/85 flex items-center justify-center">
                        <span className="text-lg font-bold uppercase tracking-widest text-primary px-4 py-1.5 select-none">
                          {overlayLabel}
                        </span>
                      </div>
                    )}

                    {/* Deal Title */}
                    <div className="col-span-4 flex items-center gap-4 mb-4 md:mb-0">
                      <div className="w-10 h-10 rounded-lg bg-background border border-border/10 dark:border-white/10 flex items-center justify-center shrink-0 text-text-muted group-hover:text-primary transition-colors">
                        <Building2 size={20} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-text-primary font-medium text-sm md:text-base line-clamp-1">{dealTitle}</h3>
                      </div>
                    </div>

                    {/* Deal Size */}
                    <div className="col-span-2 grid grid-cols-2 md:block gap-2 mb-2 md:mb-0">
                      <span className="md:hidden text-xs text-text-muted">Deal Size:</span>
                      <span className="text-sm text-text-primary">{dealSize}</span>
                    </div>

                    {/* Valuation */}
                    <div className="col-span-2 grid grid-cols-2 md:block gap-2 mb-2 md:mb-0">
                      <span className="md:hidden text-xs text-text-muted">Valuation:</span>
                      <span className="text-sm text-text-primary">{valuation}</span>
                    </div>

                    {/* Min Ticket */}
                    <div className="col-span-2 grid grid-cols-2 md:block gap-2 mb-4 md:mb-0">
                      <span className="md:hidden text-xs text-text-muted">Min Ticket:</span>
                      <span className="text-sm text-text-primary">{minTicket}</span>
                    </div>

                    {/* Progress */}
                    <div className="col-span-2">
                      <div className="flex justify-between md:justify-end md:gap-2 mb-1">
                        <span className="text-xs text-text-muted md:hidden">Status</span>
                        <span className="text-xs text-text-muted">{progress}% Subscribed</span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 overflow-hidden">
                        <div
                          className="bg-primary h-full rounded-full transition-all duration-500"
                          style={{ width: `${progress}%` }}
                        ></div>
                      </div>
                    </div>
                  </a>
                );
              })
            )}
          </div>

          {/* Pagination Controls */}
          {products.length > 0 && (
            <div className="flex items-center justify-between border-t border-border/10 dark:border-white/5 px-4 py-3 sm:px-6 mt-6">
              <div className="flex flex-1 justify-between sm:hidden">
                <button
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1 || isProductsLoading}
                  className="relative inline-flex items-center rounded-md border border-border/20 bg-accent px-4 py-2 text-sm font-medium text-text-primary hover:bg-accent/80 disabled:opacity-50"
                >
                  Previous
                </button>
                <button
                  onClick={() => setCurrentPage(p => p + 1)}
                  disabled={!hasMore || isProductsLoading}
                  className="relative ml-3 inline-flex items-center rounded-md border border-border/20 bg-accent px-4 py-2 text-sm font-medium text-text-primary hover:bg-accent/80 disabled:opacity-50"
                >
                  Next
                </button>
              </div>
              <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-end gap-4">
                <span className="text-sm text-text-muted">
                  Page {currentPage}
                </span>
                <nav className="isolate inline-flex -space-x-px rounded-md shadow-sm" aria-label="Pagination">
                  <button
                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                    disabled={currentPage === 1 || isProductsLoading}
                    className="relative inline-flex items-center rounded-l-md px-2 py-2 text-text-muted hover:bg-accent focus:z-20 focus:outline-offset-0 disabled:opacity-50 border border-border/10"
                  >
                    <span className="sr-only">Previous</span>
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    onClick={() => setCurrentPage(p => p + 1)}
                    disabled={!hasMore || isProductsLoading}
                    className="relative inline-flex items-center rounded-r-md px-2 py-2 text-text-muted hover:bg-accent focus:z-20 focus:outline-offset-0 disabled:opacity-50 border border-border/10"
                  >
                    <span className="sr-only">Next</span>
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </nav>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};