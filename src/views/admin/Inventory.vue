<script setup>
import { ref, computed, onMounted } from "vue";
import {
  Plus,
  Search,
  Filter,
  MoreVertical,
  Edit2,
  Trash2,
  ArrowUpCircle,
  Package,
  X,
  Upload,
} from "lucide-vue-next";
import { useEcommerceStore } from "../../stores/ecommerce";

const ecommerceStore = useEcommerceStore();

onMounted(() => {
  ecommerceStore.fetchProducts();
  ecommerceStore.fetchCategories();
});

const searchQuery = ref("");
const showAddModal = ref(false);
const showEditModal = ref(false);
const showDeleteModal = ref(false);
const showFilterModal = ref(false);
const selectedProduct = ref(null);

// Filter states
const filters = ref({
  category: "",
  stockStatus: "", // all, in_stock, low_stock, out_of_stock
  priceRange: "", // all, low, medium, high
});

// Form state
const form = ref({
  name: "",
  category_id: "",
  price: "",
  stock: "",
  description: "",
  sku: "",
  images: [],
});

const imagePreviews = ref([]);

const filteredProducts = computed(() => {
  let products = ecommerceStore.products;

  // Search filter
  if (searchQuery.value) {
    products = products.filter(
      (p) =>
        p.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
        `SW-PROD-${p.id.toString().padStart(3, "0")}`
          .toLowerCase()
          .includes(searchQuery.value.toLowerCase()),
    );
  }

  // Category filter
  if (filters.value.category) {
    products = products.filter((p) => p.category === filters.value.category);
  }

  // Stock status filter
  if (filters.value.stockStatus) {
    switch (filters.value.stockStatus) {
      case "in_stock":
        products = products.filter((p) => p.stock > 10);
        break;
      case "low_stock":
        products = products.filter((p) => p.stock > 0 && p.stock <= 10);
        break;
      case "out_of_stock":
        products = products.filter((p) => p.stock === 0);
        break;
    }
  }

  // Price range filter
  if (filters.value.priceRange) {
    switch (filters.value.priceRange) {
      case "low":
        products = products.filter((p) => p.price < 50000);
        break;
      case "medium":
        products = products.filter((p) => p.price >= 50000 && p.price < 150000);
        break;
      case "high":
        products = products.filter((p) => p.price >= 150000);
        break;
    }
  }

  return products;
});

const activeFiltersCount = computed(() => {
  let count = 0;
  if (filters.value.category) count++;
  if (filters.value.stockStatus) count++;
  if (filters.value.priceRange) count++;
  return count;
});

const resetFilters = () => {
  filters.value = {
    category: "",
    stockStatus: "",
    priceRange: "",
  };
  showFilterModal.value = false;
};

const resetForm = () => {
  form.value = {
    name: "",
    category_id: "",
    price: "",
    stock: "",
    description: "",
    sku: "",
    images: [],
  };
  imagePreviews.value = [];
};

const handleImageChange = (event) => {
  const files = event.target.files;
  if (files && files.length > 0) {
    form.value.images = Array.from(files);

    // Generate previews
    imagePreviews.value = [];
    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        imagePreviews.value.push(e.target.result);
      };
      reader.readAsDataURL(file);
    });

    console.log(`${files.length} image(s) sélectionnée(s)`);
  }
};

const removeImagePreview = (index) => {
  imagePreviews.value.splice(index, 1);
  const dt = new DataTransfer();
  const files = Array.from(form.value.images);
  files.splice(index, 1);
  files.forEach((file) => dt.items.add(file));
  form.value.images = Array.from(dt.files);
};

const isSubmitting = ref(false);
const currentProductImages = ref([]);

const handleAddProduct = async () => {
  isSubmitting.value = true;
  try {
    const formData = new FormData();
    formData.append("name", form.value.name);
    formData.append("category_id", form.value.category_id);
    formData.append("price", form.value.price);
    formData.append("stock", form.value.stock);
    formData.append("description", form.value.description || "");
    formData.append("sku", form.value.sku || "");

    // Append images correctly
    if (form.value.images && form.value.images.length > 0) {
      form.value.images.forEach((image, index) => {
        formData.append(`images[${index}]`, image);
      });
    }

    await ecommerceStore.addProduct(formData);
    showAddModal.value = false;
    resetForm();
  } catch (error) {
    console.error("Erreur ajout produit:", error);
    alert("Erreur lors de l'ajout du produit: " + error);
  } finally {
    isSubmitting.value = false;
  }
};

import api from "../../services/api";

const openEditModal = async (product) => {
  selectedProduct.value = product;
  // Initialize form with basic data first
  form.value = {
    name: product.name,
    category_id: product.category_id || "",
    price: product.price,
    stock: product.stock,
    description: product.description || "",
    sku: product.sku || "",
    images: [],
  };

  imagePreviews.value = [];
  currentProductImages.value = []; // Reset first
  showEditModal.value = true;

  // Fetch full details including all images
  try {
    const response = await api.get(`/products/${product.id}`);
    const fullProduct = response.data;

    // Update form with potentially more details
    form.value.description =
      fullProduct.description || product.description || "";

    // Set images
    currentProductImages.value = fullProduct.images || [];
  } catch (error) {
    console.error("Erreur recuperation details produit:", error);
  }
};

const removeCurrentImage = async (imageId) => {
  if (confirm("Voulez-vous vraiment supprimer cette image ?")) {
    try {
      await api.delete(`/product-images/${imageId}`);
      currentProductImages.value = currentProductImages.value.filter(
        (img) => img.id !== imageId,
      );
    } catch (error) {
      console.error("Erreur suppression image:", error);
      alert("Impossible de supprimer l'image.");
    }
  }
};

const handleEditProduct = async () => {
  isSubmitting.value = true;
  try {
    const formData = new FormData();
    formData.append("name", form.value.name);
    formData.append("category_id", form.value.category_id);
    formData.append("price", form.value.price);
    formData.append("stock", form.value.stock);
    formData.append("description", form.value.description || "");
    formData.append("sku", form.value.sku || "");

    // Append new images if selected
    if (form.value.images && form.value.images.length > 0) {
      form.value.images.forEach((image, index) => {
        formData.append(`images[${index}]`, image);
      });
    }

    await ecommerceStore.updateProduct(selectedProduct.value.id, formData);
    showEditModal.value = false;
    resetForm();
    selectedProduct.value = null;
    currentProductImages.value = [];
  } catch (error) {
    console.error("Erreur modification produit:", error);
    alert("Erreur lors de la modification du produit: " + error);
  } finally {
    isSubmitting.value = false;
  }
};

const openDeleteModal = (product) => {
  selectedProduct.value = product;
  showDeleteModal.value = true;
};

const handleDeleteProduct = async () => {
  isSubmitting.value = true;
  try {
    await ecommerceStore.deleteProduct(selectedProduct.value.id);
    showDeleteModal.value = false;
    selectedProduct.value = null;
  } catch (error) {
    console.error("Erreur suppression produit:", error);
    alert("Erreur lors de la suppression du produit: " + error);
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<template>
  <div class="space-y-4 sm:space-y-6 md:space-y-8">
    <div
      class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4"
    >
      <div>
        <h2
          class="text-xl sm:text-2xl md:text-3xl font-serif font-bold text-gray-900"
        >
          Gestion de Stock
        </h2>
        <p class="text-gray-500 text-xs sm:text-sm md:text-base">
          Gérez votre inventaire et surveillez les niveaux.
        </p>
      </div>
      <button
        @click="showAddModal = true"
        class="flex items-center justify-center space-x-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-accent-gold text-white text-sm font-bold rounded-lg sm:rounded-xl hover:bg-luxury-gold transition-all shadow-lg gold-glow"
      >
        <Plus :size="18" class="sm:hidden" />
        <Plus :size="20" class="hidden sm:block" />
        <span>Nouveau Produit</span>
      </button>
    </div>

    <!-- Filters & Search -->
    <div
      class="bg-white p-3 sm:p-4 rounded-xl sm:rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
    >
      <div class="relative flex-grow">
        <Search
          :size="16"
          class="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Rechercher par nom ou SKU..."
          class="w-full pl-10 sm:pl-12 pr-4 py-2.5 bg-gray-50 border-none rounded-lg sm:rounded-xl text-sm outline-none focus:ring-2 focus:ring-accent-gold/20 transition-all font-medium"
        />
      </div>
      <div class="flex items-center gap-2 sm:gap-3">
        <button
          @click="showFilterModal = true"
          class="relative flex-grow sm:flex-none flex items-center justify-center space-x-1.5 sm:space-x-2 px-3 sm:px-4 py-2.5 bg-gray-50 text-gray-600 rounded-lg sm:rounded-xl hover:bg-gray-100 transition-all text-xs sm:text-sm font-bold"
        >
          <Filter :size="14" class="sm:hidden" />
          <Filter :size="16" class="hidden sm:block" />
          <span>Filtres</span>
          <span
            v-if="activeFiltersCount > 0"
            class="absolute -top-1 -right-1 bg-accent-gold text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold"
          >
            {{ activeFiltersCount }}
          </span>
        </button>
        <button
          class="flex-grow sm:flex-none flex items-center justify-center space-x-1.5 sm:space-x-2 px-3 sm:px-4 py-2.5 bg-gray-50 text-gray-600 rounded-lg sm:rounded-xl hover:bg-gray-100 transition-all text-xs sm:text-sm font-bold"
        >
          <ArrowUpCircle :size="14" class="sm:hidden" />
          <ArrowUpCircle :size="16" class="hidden sm:block" />
          <span>Exporter</span>
        </button>
      </div>
    </div>

    <!-- Mobile Card View -->
    <div class="sm:hidden space-y-3">
      <div
        v-for="product in filteredProducts"
        :key="product.id"
        class="bg-white rounded-xl shadow-sm border border-gray-100 p-4"
      >
        <div class="flex items-start gap-3 mb-3">
          <div
            class="w-14 h-14 rounded-lg bg-gray-50 border border-gray-100 overflow-hidden shrink-0"
          >
            <img :src="product.image" class="w-full h-full object-cover" />
          </div>
          <div class="flex-grow min-w-0">
            <p class="font-bold text-gray-900 text-sm truncate">
              {{ product.name }}
            </p>
            <p class="text-[10px] text-gray-400">
              SKU: SW-PROD-{{ product.id.toString().padStart(3, "0") }}
            </p>
            <span
              class="inline-block mt-1 px-2 py-0.5 bg-gray-100 text-gray-600 text-[9px] font-bold uppercase rounded-full"
            >
              {{ product.category }}
            </span>
          </div>
          <button class="p-1.5 text-gray-400 hover:text-gray-600">
            <MoreVertical :size="18" />
          </button>
        </div>

        <div
          class="flex items-center justify-between pt-3 border-t border-gray-100"
        >
          <div>
            <p class="text-[10px] text-gray-400 uppercase">Prix</p>
            <p class="font-bold text-sm">
              {{ product.price.toLocaleString() }} FCFA
            </p>
          </div>
          <div class="text-center">
            <p class="text-[10px] text-gray-400 uppercase">Stock</p>
            <div class="flex items-center space-x-1.5">
              <span
                class="font-bold text-sm"
                :class="product.stock < 5 ? 'text-red-500' : 'text-gray-900'"
              >
                {{ product.stock }}
              </span>
              <div class="w-12 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div
                  class="h-full rounded-full"
                  :class="[
                    product.stock < 10
                      ? 'bg-red-500'
                      : product.stock < 30
                        ? 'bg-yellow-500'
                        : 'bg-green-500',
                  ]"
                  :style="{ width: Math.min(product.stock * 2, 100) + '%' }"
                ></div>
              </div>
            </div>
          </div>
          <div class="flex items-center space-x-1">
            <button
              @click="openEditModal(product)"
              class="p-2 bg-blue-50 text-blue-600 rounded-lg"
            >
              <Edit2 :size="14" />
            </button>
            <button
              @click="openDeleteModal(product)"
              class="p-2 bg-red-50 text-red-600 rounded-lg"
            >
              <Trash2 :size="14" />
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Desktop Table View -->
    <div
      class="hidden sm:block bg-white rounded-xl sm:rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
    >
      <div class="overflow-x-auto max-w-[900px]">
        <table class="w-full text-left">
          <thead>
            <tr
              class="text-[9px] sm:text-[10px] text-gray-400 uppercase tracking-widest border-b border-gray-50"
            >
              <th class="px-4 md:px-6 lg:px-8 py-4 md:py-5">Produit</th>
              <th class="px-3 md:px-4 lg:px-6 py-4 md:py-5">Catégorie</th>
              <th class="px-3 md:px-4 lg:px-6 py-4 md:py-5">Prix</th>
              <th class="px-3 md:px-4 lg:px-6 py-4 md:py-5">Stock</th>
              <th class="px-3 md:px-4 lg:px-6 py-4 md:py-5">Statut</th>
              <th class="px-3 md:px-4 lg:px-6 py-4 md:py-5">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-50 text-xs sm:text-sm">
            <tr
              v-for="product in filteredProducts"
              :key="product.id"
              class="hover:bg-gray-50/50 transition-colors group"
            >
              <td class="px-4 md:px-6 lg:px-8 py-4 md:py-5">
                <div
                  class="flex items-center space-x-2 sm:space-x-3 md:space-x-4"
                >
                  <div
                    class="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-gray-50 border border-gray-100 overflow-hidden shrink-0"
                  >
                    <img
                      :src="product.image"
                      class="w-full h-full object-cover"
                    />
                  </div>
                  <div class="min-w-0">
                    <p
                      class="font-bold text-gray-900 truncate max-w-[120px] sm:max-w-[180px] md:max-w-none"
                    >
                      {{ product.name }}
                    </p>
                    <p class="text-[9px] sm:text-[10px] text-gray-400">
                      SKU: SW-PROD-{{ product.id.toString().padStart(3, "0") }}
                    </p>
                  </div>
                </div>
              </td>
              <td class="px-3 md:px-4 lg:px-6 py-4 md:py-5">
                <span
                  class="px-2 py-1 bg-gray-100 text-gray-600 text-[9px] sm:text-[10px] font-bold uppercase rounded-full whitespace-nowrap"
                >
                  {{ product.category }}
                </span>
              </td>
              <td
                class="px-3 md:px-4 lg:px-6 py-4 md:py-5 font-bold whitespace-nowrap"
              >
                {{ product.price.toLocaleString() }}
                <span class="font-normal text-gray-400 text-[10px]">FCFA</span>
              </td>
              <td class="px-3 md:px-4 lg:px-6 py-4 md:py-5">
                <div class="flex items-center space-x-2">
                  <span
                    class="font-bold"
                    :class="
                      product.stock < 5 ? 'text-red-500' : 'text-gray-900'
                    "
                  >
                    {{ product.stock }}
                  </span>
                  <div
                    class="w-16 sm:w-20 md:w-24 h-1.5 bg-gray-100 rounded-full overflow-hidden"
                  >
                    <div
                      class="h-full rounded-full"
                      :class="[
                        product.stock < 10
                          ? 'bg-red-500'
                          : product.stock < 30
                            ? 'bg-yellow-500'
                            : 'bg-green-500',
                      ]"
                      :style="{ width: Math.min(product.stock * 2, 100) + '%' }"
                    ></div>
                  </div>
                </div>
              </td>
              <td class="px-3 md:px-4 lg:px-6 py-4 md:py-5">
                <span
                  class="flex items-center space-x-1 font-bold text-[9px] sm:text-[10px] whitespace-nowrap"
                  :class="product.stock > 0 ? 'text-green-600' : 'text-red-600'"
                >
                  <span
                    class="w-1.5 h-1.5 rounded-full"
                    :class="product.stock > 0 ? 'bg-green-600' : 'bg-red-600'"
                  ></span>
                  <span>{{ product.stock > 0 ? "EN STOCK" : "EPUISE" }}</span>
                </span>
              </td>
              <td class="px-3 md:px-4 lg:px-6 py-4 md:py-5">
                <div
                  class="flex items-center space-x-1 sm:space-x-2 sm:opacity-0 md:opacity-100 sm:group-hover:opacity-100 transition-opacity"
                >
                  <button
                    @click="openEditModal(product)"
                    class="p-1.5 sm:p-2 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors"
                  >
                    <Edit2 :size="14" class="sm:hidden" />
                    <Edit2 :size="16" class="hidden sm:block" />
                  </button>
                  <button
                    @click="openDeleteModal(product)"
                    class="p-1.5 sm:p-2 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors"
                  >
                    <Trash2 :size="14" class="sm:hidden" />
                    <Trash2 :size="16" class="hidden sm:block" />
                  </button>
                  <button
                    class="p-1.5 sm:p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <MoreVertical :size="14" class="sm:hidden" />
                    <MoreVertical :size="16" class="hidden sm:block" />
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>

  <!-- Add Product Modal -->
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="showAddModal"
        class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
        @click.self="showAddModal = false"
      >
        <div
          class="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        >
          <div
            class="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between"
          >
            <h3 class="text-xl font-bold">Ajouter un Produit</h3>
            <button
              @click="showAddModal = false"
              class="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X :size="20" />
            </button>
          </div>

          <form @submit.prevent="handleAddProduct" class="p-6 space-y-4">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-bold text-gray-700 mb-2"
                  >Nom du produit *</label
                >
                <input
                  v-model="form.name"
                  type="text"
                  required
                  class="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent-gold/20 focus:border-accent-gold outline-none"
                />
              </div>

              <div>
                <label class="block text-sm font-bold text-gray-700 mb-2"
                  >Catégorie *</label
                >
                <select
                  v-model="form.category_id"
                  required
                  class="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent-gold/20 focus:border-accent-gold outline-none"
                >
                  <option value="">Sélectionner...</option>
                  <option
                    v-for="cat in ecommerceStore.categories.filter((c) => c.id)"
                    :key="cat.id"
                    :value="cat.id"
                  >
                    {{ cat.name }}
                  </option>
                </select>
              </div>

              <div>
                <label class="block text-sm font-bold text-gray-700 mb-2"
                  >Prix (FCFA) *</label
                >
                <input
                  v-model="form.price"
                  type="number"
                  required
                  min="0"
                  class="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent-gold/20 focus:border-accent-gold outline-none"
                />
              </div>

              <div>
                <label class="block text-sm font-bold text-gray-700 mb-2"
                  >Stock *</label
                >
                <input
                  v-model="form.stock"
                  type="number"
                  required
                  min="0"
                  class="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent-gold/20 focus:border-accent-gold outline-none"
                />
              </div>

              <div>
                <label class="block text-sm font-bold text-gray-700 mb-2"
                  >SKU</label
                >
                <input
                  v-model="form.sku"
                  type="text"
                  class="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent-gold/20 focus:border-accent-gold outline-none"
                />
              </div>
            </div>

            <div>
              <label class="block text-sm font-bold text-gray-700 mb-2"
                >Description</label
              >
              <textarea
                v-model="form.description"
                rows="3"
                class="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent-gold/20 focus:border-accent-gold outline-none resize-none"
              ></textarea>
            </div>

            <div>
              <label class="block text-sm font-bold text-gray-700 mb-2"
                >Images</label
              >
              <div
                class="border-2 border-dashed border-gray-200 rounded-lg p-6 text-center hover:border-accent-gold transition-colors"
              >
                <Upload :size="32" class="mx-auto text-gray-400 mb-2" />
                <input
                  type="file"
                  @change="handleImageChange"
                  multiple
                  accept="image/*"
                  class="hidden"
                  id="add-images"
                />
                <label for="add-images" class="cursor-pointer">
                  <span class="text-sm text-gray-600"
                    >Cliquez pour ajouter des images</span
                  >
                  <p class="text-xs text-gray-400 mt-1">PNG, JPG jusqu'à 2MB</p>
                </label>
                <p
                  v-if="form.images.length > 0"
                  class="text-xs text-accent-gold mt-2"
                >
                  {{ form.images.length }} image(s) sélectionnée(s)
                </p>
              </div>

              <!-- Image Previews -->
              <div
                v-if="imagePreviews.length > 0"
                class="grid grid-cols-3 gap-3 mt-4"
              >
                <div
                  v-for="(preview, index) in imagePreviews"
                  :key="index"
                  class="relative group"
                >
                  <img
                    :src="preview"
                    class="w-full h-24 object-cover rounded-lg border border-gray-200"
                  />
                  <button
                    type="button"
                    @click="removeImagePreview(index)"
                    class="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X :size="14" />
                  </button>
                  <span
                    v-if="index === 0"
                    class="absolute bottom-1 left-1 bg-accent-gold text-white text-[9px] px-2 py-0.5 rounded-full font-bold"
                  >
                    Principale
                  </span>
                </div>
              </div>
            </div>

            <div
              class="flex items-center justify-end space-x-3 pt-4 border-t border-gray-100"
            >
              <button
                type="button"
                @click="showAddModal = false"
                class="px-6 py-2.5 text-gray-600 hover:bg-gray-100 rounded-lg font-bold transition-colors"
              >
                Annuler
              </button>
              <button
                type="submit"
                :disabled="isSubmitting"
                class="px-6 py-2.5 bg-accent-gold text-white rounded-lg font-bold hover:bg-luxury-gold transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                <svg
                  v-if="isSubmitting"
                  class="animate-spin h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    class="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    stroke-width="4"
                  ></circle>
                  <path
                    class="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                <span>{{
                  isSubmitting ? "Ajout en cours..." : "Ajouter"
                }}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </Transition>
  </Teleport>

  <!-- Edit Product Modal -->
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="showEditModal"
        class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
        @click.self="showEditModal = false"
      >
        <div
          class="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        >
          <div
            class="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between"
          >
            <h3 class="text-xl font-bold">Modifier le Produit</h3>
            <button
              @click="showEditModal = false"
              class="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X :size="20" />
            </button>
          </div>

          <form @submit.prevent="handleEditProduct" class="p-6 space-y-4">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-bold text-gray-700 mb-2"
                  >Nom du produit *</label
                >
                <input
                  v-model="form.name"
                  type="text"
                  required
                  class="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent-gold/20 focus:border-accent-gold outline-none"
                />
              </div>

              <div>
                <label class="block text-sm font-bold text-gray-700 mb-2"
                  >Catégorie *</label
                >
                <select
                  v-model="form.category_id"
                  required
                  class="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent-gold/20 focus:border-accent-gold outline-none"
                >
                  <option value="">Sélectionner...</option>
                  <option
                    v-for="cat in ecommerceStore.categories.filter((c) => c.id)"
                    :key="cat.id"
                    :value="cat.id"
                  >
                    {{ cat.name }}
                  </option>
                </select>
              </div>

              <div>
                <label class="block text-sm font-bold text-gray-700 mb-2"
                  >Prix (FCFA) *</label
                >
                <input
                  v-model="form.price"
                  type="number"
                  required
                  min="0"
                  class="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent-gold/20 focus:border-accent-gold outline-none"
                />
              </div>

              <div>
                <label class="block text-sm font-bold text-gray-700 mb-2"
                  >Stock *</label
                >
                <input
                  v-model="form.stock"
                  type="number"
                  required
                  min="0"
                  class="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent-gold/20 focus:border-accent-gold outline-none"
                />
              </div>

              <div>
                <label class="block text-sm font-bold text-gray-700 mb-2"
                  >SKU</label
                >
                <input
                  v-model="form.sku"
                  type="text"
                  class="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent-gold/20 focus:border-accent-gold outline-none"
                />
              </div>
            </div>

            <div>
              <label class="block text-sm font-bold text-gray-700 mb-2"
                >Description</label
              >
              <textarea
                v-model="form.description"
                rows="3"
                class="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent-gold/20 focus:border-accent-gold outline-none resize-none"
              ></textarea>
            </div>

            <!-- Current Images -->
            <div v-if="currentProductImages.length > 0">
              <label class="block text-sm font-bold text-gray-700 mb-2"
                >Images actuelles</label
              >
              <div class="grid grid-cols-3 gap-3">
                <div
                  v-for="image in currentProductImages"
                  :key="image.id"
                  class="relative group"
                >
                  <img
                    :src="ecommerceStore.getImageUrl(image.image_path)"
                    class="w-full h-24 object-cover rounded-lg border border-gray-200"
                  />
                  <button
                    type="button"
                    @click="removeCurrentImage(image.id)"
                    class="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X :size="14" />
                  </button>
                  <span
                    v-if="image.is_primary"
                    class="absolute bottom-1 left-1 bg-accent-gold text-white text-[9px] px-2 py-0.5 rounded-full font-bold"
                  >
                    Principale
                  </span>
                </div>
              </div>
            </div>

            <div>
              <label class="block text-sm font-bold text-gray-700 mb-2"
                >Nouvelles Images (optionnel)</label
              >
              <div
                class="border-2 border-dashed border-gray-200 rounded-lg p-6 text-center hover:border-accent-gold transition-colors"
              >
                <Upload :size="32" class="mx-auto text-gray-400 mb-2" />
                <input
                  type="file"
                  @change="handleImageChange"
                  multiple
                  accept="image/*"
                  class="hidden"
                  id="edit-images"
                />
                <label for="edit-images" class="cursor-pointer">
                  <span class="text-sm text-gray-600"
                    >Cliquez pour changer les images</span
                  >
                  <p class="text-xs text-gray-400 mt-1">PNG, JPG jusqu'à 2MB</p>
                </label>
                <p
                  v-if="form.images.length > 0"
                  class="text-xs text-accent-gold mt-2"
                >
                  {{ form.images.length }} nouvelle(s) image(s) sélectionnée(s)
                </p>
              </div>

              <!-- Image Previews -->
              <div
                v-if="imagePreviews.length > 0"
                class="grid grid-cols-3 gap-3 mt-4"
              >
                <div
                  v-for="(preview, index) in imagePreviews"
                  :key="index"
                  class="relative group"
                >
                  <img
                    :src="preview"
                    class="w-full h-24 object-cover rounded-lg border border-gray-200"
                  />
                  <button
                    type="button"
                    @click="removeImagePreview(index)"
                    class="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X :size="14" />
                  </button>
                  <span
                    v-if="index === 0"
                    class="absolute bottom-1 left-1 bg-accent-gold text-white text-[9px] px-2 py-0.5 rounded-full font-bold"
                  >
                    Principale
                  </span>
                </div>
              </div>
            </div>

            <div
              class="flex items-center justify-end space-x-3 pt-4 border-t border-gray-100"
            >
              <button
                type="button"
                @click="showEditModal = false"
                class="px-6 py-2.5 text-gray-600 hover:bg-gray-100 rounded-lg font-bold transition-colors"
              >
                Annuler
              </button>
              <button
                type="submit"
                :disabled="isSubmitting"
                class="px-6 py-2.5 bg-accent-gold text-white rounded-lg font-bold hover:bg-luxury-gold transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                <svg
                  v-if="isSubmitting"
                  class="animate-spin h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    class="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    stroke-width="4"
                  ></circle>
                  <path
                    class="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                <span>{{
                  isSubmitting ? "Modification en cours..." : "Modifier"
                }}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </Transition>
  </Teleport>

  <!-- Delete Confirmation Modal -->
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="showDeleteModal"
        class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
        @click.self="showDeleteModal = false"
      >
        <div class="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6">
          <h3 class="text-xl font-bold mb-4">Confirmer la suppression</h3>
          <p class="text-gray-600 mb-6">
            Êtes-vous sûr de vouloir supprimer
            <strong>{{ selectedProduct?.name }}</strong> ? Cette action est
            irréversible.
          </p>

          <div class="flex items-center justify-end space-x-3">
            <button
              @click="showDeleteModal = false"
              class="px-6 py-2.5 text-gray-600 hover:bg-gray-100 rounded-lg font-bold transition-colors"
            >
              Annuler
            </button>
            <button
              @click="handleDeleteProduct"
              :disabled="isSubmitting"
              class="px-6 py-2.5 bg-red-500 text-white rounded-lg font-bold hover:bg-red-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              <svg
                v-if="isSubmitting"
                class="animate-spin h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  class="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  stroke-width="4"
                ></circle>
                <path
                  class="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              <span>{{ isSubmitting ? "Suppression..." : "Supprimer" }}</span>
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>

  <!-- Filter Modal -->
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="showFilterModal"
        class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
        @click.self="showFilterModal = false"
      >
        <div class="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6">
          <div class="flex items-center justify-between mb-6">
            <h3 class="text-xl font-bold">Filtres</h3>
            <button
              @click="showFilterModal = false"
              class="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X :size="20" />
            </button>
          </div>

          <div class="space-y-4">
            <!-- Category Filter -->
            <div>
              <label class="block text-sm font-bold text-gray-700 mb-2"
                >Catégorie</label
              >
              <select
                v-model="filters.category"
                class="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent-gold/20 focus:border-accent-gold outline-none"
              >
                <option value="">Toutes les catégories</option>
                <option
                  v-for="cat in ecommerceStore.categories.filter((c) => c.id)"
                  :key="cat.id"
                  :value="cat.name"
                >
                  {{ cat.name }}
                </option>
              </select>
            </div>

            <!-- Stock Status Filter -->
            <div>
              <label class="block text-sm font-bold text-gray-700 mb-2"
                >Statut du stock</label
              >
              <select
                v-model="filters.stockStatus"
                class="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent-gold/20 focus:border-accent-gold outline-none"
              >
                <option value="">Tous les statuts</option>
                <option value="in_stock">En stock (> 10)</option>
                <option value="low_stock">Stock faible (1-10)</option>
                <option value="out_of_stock">Épuisé (0)</option>
              </select>
            </div>

            <!-- Price Range Filter -->
            <div>
              <label class="block text-sm font-bold text-gray-700 mb-2"
                >Gamme de prix</label
              >
              <select
                v-model="filters.priceRange"
                class="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent-gold/20 focus:border-accent-gold outline-none"
              >
                <option value="">Tous les prix</option>
                <option value="low">Bas (< 50,000 FCFA)</option>
                <option value="medium">Moyen (50,000 - 150,000 FCFA)</option>
                <option value="high">Élevé (> 150,000 FCFA)</option>
              </select>
            </div>
          </div>

          <div
            class="flex items-center justify-end space-x-3 mt-6 pt-4 border-t border-gray-100"
          >
            <button
              @click="resetFilters"
              class="px-6 py-2.5 text-gray-600 hover:bg-gray-100 rounded-lg font-bold transition-colors"
            >
              Réinitialiser
            </button>
            <button
              @click="showFilterModal = false"
              class="px-6 py-2.5 bg-accent-gold text-white rounded-lg font-bold hover:bg-luxury-gold transition-colors"
            >
              Appliquer
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-active .bg-white,
.modal-leave-active .bg-white {
  transition: transform 0.3s ease;
}

.modal-enter-from .bg-white,
.modal-leave-to .bg-white {
  transform: scale(0.95);
}
</style>
