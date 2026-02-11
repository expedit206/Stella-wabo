import { defineStore } from 'pinia'
import api from '../services/api'

export const useEcommerceStore = defineStore('ecommerce', {
  state: () => ({
    products: [],
    categories: [],
    cart: [],
    loading: false,
    error: null,
    pagination: {
      current_page: 1,
      last_page: 1,
      total: 0
    }
  }),
  
  getters: {
    cartTotal: (state) => state.cart.reduce((total, item) => total + (item.price * item.quantity), 0),
    cartCount: (state) => state.cart.reduce((count, item) => count + item.quantity, 0),
    
    // Helper to format image URLs
    getImageUrl: () => (path) => {
      if (!path) return 'https://via.placeholder.com/300';
      if (path.startsWith('http')) return path;
      const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';
      return `${baseUrl.replace('/api', '')}/storage/${path}`;
    }
  },
  
  actions: {
    async fetchProducts(params = {}) {
      this.loading = true;
      try {
        // Build query parameters
        const queryParams = {
          page: params.page || 1,
          per_page: params.per_page || 12,
          search: params.search || '',
          category_id: params.category_id || null,
          min_price: params.min_price || null,
          max_price: params.max_price || null,
          in_stock: params.in_stock || null,
          sort_by: params.sort_by || 'created_at',
          sort_order: params.sort_order || 'desc'
        };

        // Remove null/empty values
        Object.keys(queryParams).forEach(key => {
          if (queryParams[key] === null || queryParams[key] === '') {
            delete queryParams[key];
          }
        });

        const response = await api.get('/products', { params: queryParams });
        
        // Map products with formatted data
        this.products = response.data.data.map(product => ({
          ...product,
          image: product.primary_image?.image_path 
            ? this.getImageUrl(product.primary_image.image_path)
            : 'https://via.placeholder.com/300',
          category: product.category?.name || 'Inconnu',
          rating: 5.0
        }));
        
        // Update pagination info
        this.pagination = {
          current_page: response.data.current_page,
          last_page: response.data.last_page,
          total: response.data.total
        };

        return response.data;
      } catch (err) {
        this.error = err.message || 'Failed to fetch products';
        console.error(err);
      } finally {
        this.loading = false;
      }
    },

    async fetchCategories() {
      try {
        const response = await api.get('/categories');
        this.categories = [{ id: null, name: 'Tous' }, ...response.data];
      } catch (err) {
        console.error('Failed to fetch categories', err);
      }
    },

    addToCart(product) {
      const existing = this.cart.find(item => item.id === product.id)
      if (existing) {
        existing.quantity++
      } else {
        this.cart.push({ ...product, quantity: 1 })
      }
    },
    
    removeFromCart(productId) {
      this.cart = this.cart.filter(item => item.id !== productId)
    },
    
    updateQuantity(productId, quantity) {
      const item = this.cart.find(item => item.id === productId)
      if (item) {
        item.quantity = quantity
        if (item.quantity <= 0) this.removeFromCart(productId)
      }
    },

    // Admin Actions
    async addProduct(productData) {
      this.loading = true
      try {
        const response = await api.post('/products', productData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        })
        // Refresh products
        await this.fetchProducts()
        return response.data
      } catch (err) {
        throw err.response?.data?.message || err.message
      } finally {
        this.loading = false
      }
    },

    async updateProduct(id, productData) {
      this.loading = true
      try {
        // Note: For PUT/PATCH with FormData in Laravel, we often need to use POST with _method: 'PUT'
        if (productData instanceof FormData) {
            productData.append('_method', 'PUT')
        }
        const response = await api.post(`/products/${id}`, productData, {
             headers: { 'Content-Type': 'multipart/form-data' }
        })
        await this.fetchProducts()
        return response.data
      } catch (err) {
        throw err.response?.data?.message || err.message
      } finally {
        this.loading = false
      }
    },

    async deleteProduct(id) {
      this.loading = true
      try {
        await api.delete(`/products/${id}`)
        this.products = this.products.filter(p => p.id !== id)
      } catch (err) {
        throw err.response?.data?.message || err.message
      } finally {
        this.loading = false
      }
    }
  }
})
