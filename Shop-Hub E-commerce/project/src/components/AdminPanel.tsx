import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Package, Users, ShoppingBag } from 'lucide-react';
import { Product } from '../types';
import { products as initialProducts } from '../data/products';

interface AdminPanelProps {
  currentProducts: Product[];
  onProductUpdate: (products: Product[]) => void;
}

export function AdminPanel({ currentProducts, onProductUpdate }: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<'products' | 'orders' | 'users'>('products');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAddingProduct, setIsAddingProduct] = useState(false);

  const [productForm, setProductForm] = useState<Partial<Product>>({
    name: '',
    description: '',
    price: 0,
    category: 'electronics',
    image: '',
    inStock: true,
    stock: 0,
    rating: 0,
    reviews: 0,
    features: [],
  });

  const handleAddProduct = () => {
    const newProduct: Product = {
      ...productForm,
      id: Date.now().toString(),
      images: [productForm.image || ''],
      features: productForm.features || [],
    } as Product;
    
    const updatedProducts = [...currentProducts, newProduct];
    onProductUpdate(updatedProducts);
    setIsAddingProduct(false);
    resetForm();
  };

  const handleEditProduct = () => {
    if (!editingProduct) return;
    
    const updatedProducts = currentProducts.map(p => 
      p.id === editingProduct.id 
        ? { ...productForm, id: editingProduct.id, images: [productForm.image || ''] } as Product
        : p
    );
    onProductUpdate(updatedProducts);
    setEditingProduct(null);
    resetForm();
  };

  const handleDeleteProduct = (productId: string) => {
    const updatedProducts = currentProducts.filter(p => p.id !== productId);
    onProductUpdate(updatedProducts);
  };

  const resetForm = () => {
    setProductForm({
      name: '',
      description: '',
      price: 0,
      category: 'electronics',
      image: '',
      inStock: true,
      stock: 0,
      rating: 0,
      reviews: 0,
      features: [],
    });
  };

  const startEdit = (product: Product) => {
    setEditingProduct(product);
    setProductForm({
      ...product,
      image: product.image,
    });
  };

  const tabs = [
    { id: 'products' as const, label: 'Products', icon: Package },
    { id: 'orders' as const, label: 'Orders', icon: ShoppingBag },
    { id: 'users' as const, label: 'Users', icon: Users },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Admin Panel</h1>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-8">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <tab.icon className="h-5 w-5" />
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Products Tab */}
      {activeTab === 'products' && (
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-semibold">Product Management</h2>
            <button
              onClick={() => setIsAddingProduct(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
            >
              <Plus className="h-5 w-5" />
              <span>Add Product</span>
            </button>
          </div>

          {/* Product Form Modal */}
          {(isAddingProduct || editingProduct) && (
            <div className="fixed inset-0 z-50 overflow-y-auto">
              <div className="flex min-h-screen items-center justify-center p-4">
                <div className="fixed inset-0 bg-black bg-opacity-50" onClick={() => {
                  setIsAddingProduct(false);
                  setEditingProduct(null);
                  resetForm();
                }} />
                
                <div className="relative bg-white rounded-lg shadow-xl w-full max-w-2xl">
                  <div className="p-6">
                    <h3 className="text-lg font-semibold mb-4">
                      {isAddingProduct ? 'Add New Product' : 'Edit Product'}
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Product Name
                        </label>
                        <input
                          type="text"
                          value={productForm.name}
                          onChange={(e) => setProductForm({...productForm, name: e.target.value})}
                          className="w-full p-2 border border-gray-300 rounded-lg"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Price
                        </label>
                        <input
                          type="number"
                          value={productForm.price}
                          onChange={(e) => setProductForm({...productForm, price: parseFloat(e.target.value) || 0})}
                          className="w-full p-2 border border-gray-300 rounded-lg"
                        />
                      </div>
                      
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Description
                        </label>
                        <textarea
                          value={productForm.description}
                          onChange={(e) => setProductForm({...productForm, description: e.target.value})}
                          rows={3}
                          className="w-full p-2 border border-gray-300 rounded-lg"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Category
                        </label>
                        <select
                          value={productForm.category}
                          onChange={(e) => setProductForm({...productForm, category: e.target.value})}
                          className="w-full p-2 border border-gray-300 rounded-lg"
                        >
                          <option value="electronics">Electronics</option>
                          <option value="clothing">Clothing</option>
                          <option value="home">Home & Garden</option>
                          <option value="sports">Sports & Fitness</option>
                          <option value="books">Books</option>
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Stock
                        </label>
                        <input
                          type="number"
                          value={productForm.stock}
                          onChange={(e) => setProductForm({...productForm, stock: parseInt(e.target.value) || 0})}
                          className="w-full p-2 border border-gray-300 rounded-lg"
                        />
                      </div>
                      
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Image URL
                        </label>
                        <input
                          type="url"
                          value={productForm.image}
                          onChange={(e) => setProductForm({...productForm, image: e.target.value})}
                          className="w-full p-2 border border-gray-300 rounded-lg"
                        />
                      </div>
                    </div>
                    
                    <div className="flex justify-end space-x-4 mt-6">
                      <button
                        onClick={() => {
                          setIsAddingProduct(false);
                          setEditingProduct(null);
                          resetForm();
                        }}
                        className="px-4 py-2 text-gray-600 hover:text-gray-800"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={isAddingProduct ? handleAddProduct : handleEditProduct}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        {isAddingProduct ? 'Add Product' : 'Save Changes'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Products Table */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Product
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Price
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Stock
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {currentProducts.map((product) => (
                  <tr key={product.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <img
                            className="h-10 w-10 rounded-lg object-cover"
                            src={product.image}
                            alt={product.name}
                          />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">
                            {product.name}
                          </div>
                          <div className="text-sm text-gray-500">
                            {product.category}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      ${product.price.toFixed(2)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {product.stock}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button
                        onClick={() => startEdit(product)}
                        className="text-indigo-600 hover:text-indigo-900 mr-4"
                      >
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteProduct(product.id)}
                        className="text-red-600 hover:text-red-900"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Orders Tab */}
      {activeTab === 'orders' && (
        <div>
          <h2 className="text-2xl font-semibold mb-6">Order Management</h2>
          <div className="bg-white rounded-lg shadow-md p-6">
            <p className="text-gray-600">Order management functionality would be implemented here. This would include:</p>
            <ul className="mt-4 space-y-2 text-gray-600">
              <li>• View all customer orders</li>
              <li>• Update order status</li>
              <li>• Process refunds</li>
              <li>• Generate shipping labels</li>
              <li>• Analytics and reporting</li>
            </ul>
          </div>
        </div>
      )}

      {/* Users Tab */}
      {activeTab === 'users' && (
        <div>
          <h2 className="text-2xl font-semibold mb-6">User Management</h2>
          <div className="bg-white rounded-lg shadow-md p-6">
            <p className="text-gray-600">User management functionality would be implemented here. This would include:</p>
            <ul className="mt-4 space-y-2 text-gray-600">
              <li>• View all registered users</li>
              <li>• Manage user roles and permissions</li>
              <li>• View user activity and order history</li>
              <li>• Handle customer support tickets</li>
              <li>• User analytics and insights</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}