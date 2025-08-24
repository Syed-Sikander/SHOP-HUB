import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { ProductGrid } from './components/ProductGrid';
import { CategoryFilter } from './components/CategoryFilter';
import { PriceFilter } from './components/PriceFilter';
import { Cart } from './components/Cart';
import { ProductDetail } from './components/ProductDetail';
import { AuthModal } from './components/AuthModal';
import { Checkout } from './components/Checkout';
import { OrderSuccess } from './components/OrderSuccess';
import { AdminPanel } from './components/AdminPanel';
import { CartProvider } from './contexts/CartContext';
import { AuthProvider } from './contexts/AuthContext';
import { Product, Order } from './types';
import { products as initialProducts, categories } from './data/products';

type Page = 'home' | 'products' | 'admin' | 'checkout' | 'order-success' | 'orders' | 'profile';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(initialProducts);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);
  
  // Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(500);
  
  // Modal states
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isProductDetailOpen, setIsProductDetailOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // Apply filters
  useEffect(() => {
    let filtered = products;

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Category filter
    if (selectedCategory) {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // Price filter
    filtered = filtered.filter(product => 
      product.price >= minPrice && product.price <= maxPrice
    );

    setFilteredProducts(filtered);
  }, [products, searchQuery, selectedCategory, minPrice, maxPrice]);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setIsProductDetailOpen(true);
  };

  const handleOrderComplete = (order: Order) => {
    setCompletedOrder(order);
    setCurrentPage('order-success');
  };

  const handlePriceChange = (min: number, max: number) => {
    setMinPrice(min);
    setMaxPrice(max);
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
              <div className="max-w-7xl mx-auto px-4 py-24">
                <div className="text-center">
                  <h1 className="text-5xl font-bold mb-6">Welcome to ShopHub</h1>
                  <p className="text-xl mb-8 opacity-90">
                    Discover amazing products at unbeatable prices
                  </p>
                  <button
                    onClick={() => setCurrentPage('products')}
                    className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors"
                  >
                    Start Shopping
                  </button>
                </div>
              </div>
            </div>

            {/* Featured Products */}
            <div className="max-w-7xl mx-auto px-4 py-16">
              <h2 className="text-3xl font-bold text-center mb-12">Featured Products</h2>
              <ProductGrid
                products={products.slice(0, 4)}
                onProductClick={handleProductClick}
              />
              
              <div className="text-center mt-12">
                <button
                  onClick={() => setCurrentPage('products')}
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  View All Products
                </button>
              </div>
            </div>
          </div>
        );

      case 'products':
        return (
          <div className="min-h-screen bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 py-8">
              <div className="flex flex-col lg:flex-row gap-8">
                {/* Filters Sidebar */}
                <div className="lg:w-64 flex-shrink-0">
                  <CategoryFilter
                    categories={categories}
                    selectedCategory={selectedCategory}
                    onCategoryChange={setSelectedCategory}
                  />
                  <PriceFilter
                    minPrice={minPrice}
                    maxPrice={maxPrice}
                    onPriceChange={handlePriceChange}
                  />
                </div>

                {/* Products Grid */}
                <div className="flex-1">
                  <div className="mb-6">
                    <h1 className="text-3xl font-bold mb-2">Products</h1>
                    <p className="text-gray-600">
                      Showing {filteredProducts.length} products
                    </p>
                  </div>
                  <ProductGrid
                    products={filteredProducts}
                    onProductClick={handleProductClick}
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 'admin':
        return (
          <AdminPanel
            currentProducts={products}
            onProductUpdate={setProducts}
          />
        );

      case 'checkout':
        return (
          <Checkout
            onOrderComplete={handleOrderComplete}
            onBack={() => setCurrentPage('products')}
          />
        );

      case 'order-success':
        return completedOrder ? (
          <OrderSuccess
            order={completedOrder}
            onContinueShopping={() => {
              setCurrentPage('home');
              setCompletedOrder(null);
            }}
          />
        ) : null;

      case 'orders':
        return (
          <div className="max-w-4xl mx-auto px-4 py-16 text-center">
            <h1 className="text-3xl font-bold mb-8">Order History</h1>
            <div className="bg-white rounded-lg shadow-md p-8">
              <p className="text-gray-600">
                Order history functionality would be implemented here. This would show:
              </p>
              <ul className="mt-4 space-y-2 text-gray-600 text-left max-w-md mx-auto">
                <li>• Past orders with details</li>
                <li>• Order status and tracking</li>
                <li>• Reorder functionality</li>
                <li>• Download invoices</li>
                <li>• Return/refund requests</li>
              </ul>
            </div>
          </div>
        );

      case 'profile':
        return (
          <div className="max-w-4xl mx-auto px-4 py-16 text-center">
            <h1 className="text-3xl font-bold mb-8">User Profile</h1>
            <div className="bg-white rounded-lg shadow-md p-8">
              <p className="text-gray-600">
                User profile functionality would be implemented here. This would include:
              </p>
              <ul className="mt-4 space-y-2 text-gray-600 text-left max-w-md mx-auto">
                <li>• Personal information management</li>
                <li>• Address book</li>
                <li>• Payment methods</li>
                <li>• Preferences and settings</li>
                <li>• Wishlist management</li>
              </ul>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <AuthProvider>
      <CartProvider>
        <div className="min-h-screen bg-gray-50">
          <Header
            onCartClick={() => setIsCartOpen(true)}
            onAuthClick={() => setIsAuthModalOpen(true)}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
          />

          {renderCurrentPage()}

          {/* Modals */}
          <Cart
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
            onCheckout={() => {
              setCurrentPage('checkout');
              setIsCartOpen(false);
            }}
          />

          <ProductDetail
            product={selectedProduct}
            isOpen={isProductDetailOpen}
            onClose={() => {
              setIsProductDetailOpen(false);
              setSelectedProduct(null);
            }}
          />

          <AuthModal
            isOpen={isAuthModalOpen}
            onClose={() => setIsAuthModalOpen(false)}
          />
        </div>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;