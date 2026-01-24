<!-- Add Product Modal -->
    <Teleport to="body">
      <Transition name="modal">
        <div v-if="showAddModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" @click.self="showAddModal = false">
          <div class="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div class="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
              <h3 class="text-xl font-bold">Ajouter un Produit</h3>
              <button @click="showAddModal = false" class="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <X :size="20" />
              </button>
            </div>
            
            <form @submit.prevent="handleAddProduct" class="p-6 space-y-4">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-bold text-gray-700 mb-2">Nom du produit *</label>
                  <input v-model="form.name" type="text" required class="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent-gold/20 focus:border-accent-gold outline-none" />
                </div>
                
                <div>
                  <label class="block text-sm font-bold text-gray-700 mb-2">Catégorie *</label>
                  <select v-model="form.category_id" required class="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent-gold/20 focus:border-accent-gold outline-none">
                    <option value="">Sélectionner...</option>
                    <option v-for="cat in ecommerceStore.categories.filter(c => c.id)" :key="cat.id" :value="cat.id">{{ cat.name }}</option>
                  </select>
                </div>
                
                <div>
                  <label class="block text-sm font-bold text-gray-700 mb-2">Prix (FCFA) *</label>
                  <input v-model="form.price" type="number" required min="0" class="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent-gold/20 focus:border-accent-gold outline-none" />
                </div>
                
                <div>
                  <label class="block text-sm font-bold text-gray-700 mb-2">Stock *</label>
                  <input v-model="form.stock" type="number" required min="0" class="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent-gold/20 focus:border-accent-gold outline-none" />
                </div>
                
                <div>
                  <label class="block text-sm font-bold text-gray-700 mb-2">SKU</label>
                  <input v-model="form.sku" type="text" class="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent-gold/20 focus:border-accent-gold outline-none" />
                </div>
              </div>
              
              <div>
                <label class="block text-sm font-bold text-gray-700 mb-2">Description</label>
                <textarea v-model="form.description" rows="3" class="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent-gold/20 focus:border-accent-gold outline-none resize-none"></textarea>
              </div>
              
              <div>
                <label class="block text-sm font-bold text-gray-700 mb-2">Images</label>
                <div class="border-2 border-dashed border-gray-200 rounded-lg p-6 text-center hover:border-accent-gold transition-colors">
                  <Upload :size="32" class="mx-auto text-gray-400 mb-2" />
                  <input type="file" @change="handleImageChange" multiple accept="image/*" class="hidden" id="add-images" />
                  <label for="add-images" class="cursor-pointer">
                    <span class="text-sm text-gray-600">Cliquez pour ajouter des images</span>
                    <p class="text-xs text-gray-400 mt-1">PNG, JPG jusqu'à 2MB</p>
                  </label>
                  <p v-if="form.images.length > 0" class="text-xs text-accent-gold mt-2">{{ form.images.length }} image(s) sélectionnée(s)</p>
                </div>
              </div>
              
              <div class="flex items-center justify-end space-x-3 pt-4 border-t border-gray-100">
                <button type="button" @click="showAddModal = false" class="px-6 py-2.5 text-gray-600 hover:bg-gray-100 rounded-lg font-bold transition-colors">
                  Annuler
                </button>
                <button type="submit" class="px-6 py-2.5 bg-accent-gold text-white rounded-lg font-bold hover:bg-luxury-gold transition-colors">
                  Ajouter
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
        <div v-if="showEditModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" @click.self="showEditModal = false">
          <div class="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div class="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
              <h3 class="text-xl font-bold">Modifier le Produit</h3>
              <button @click="showEditModal = false" class="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <X :size="20" />
              </button>
            </div>
            
            <form @submit.prevent="handleEditProduct" class="p-6 space-y-4">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-bold text-gray-700 mb-2">Nom du produit *</label>
                  <input v-model="form.name" type="text" required class="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent-gold/20 focus:border-accent-gold outline-none" />
                </div>
                
                <div>
                  <label class="block text-sm font-bold text-gray-700 mb-2">Catégorie *</label>
                  <select v-model="form.category_id" required class="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent-gold/20 focus:border-accent-gold outline-none">
                    <option value="">Sélectionner...</option>
                    <option v-for="cat in ecommerceStore.categories.filter(c => c.id)" :key="cat.id" :value="cat.id">{{ cat.name }}</option>
                  </select>
                </div>
                
                <div>
                  <label class="block text-sm font-bold text-gray-700 mb-2">Prix (FCFA) *</label>
                  <input v-model="form.price" type="number" required min="0" class="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent-gold/20 focus:border-accent-gold outline-none" />
                </div>
                
                <div>
                  <label class="block text-sm font-bold text-gray-700 mb-2">Stock *</label>
                  <input v-model="form.stock" type="number" required min="0" class="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent-gold/20 focus:border-accent-gold outline-none" />
                </div>
                
                <div>
                  <label class="block text-sm font-bold text-gray-700 mb-2">SKU</label>
                  <input v-model="form.sku" type="text" class="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent-gold/20 focus:border-accent-gold outline-none" />
                </div>
              </div>
              
              <div>
                <label class="block text-sm font-bold text-gray-700 mb-2">Description</label>
                <textarea v-model="form.description" rows="3" class="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent-gold/20 focus:border-accent-gold outline-none resize-none"></textarea>
              </div>
              
              <div>
                <label class="block text-sm font-bold text-gray-700 mb-2">Nouvelles Images (optionnel)</label>
                <div class="border-2 border-dashed border-gray-200 rounded-lg p-6 text-center hover:border-accent-gold transition-colors">
                  <Upload :size="32" class="mx-auto text-gray-400 mb-2" />
                  <input type="file" @change="handleImageChange" multiple accept="image/*" class="hidden" id="edit-images" />
                  <label for="edit-images" class="cursor-pointer">
                    <span class="text-sm text-gray-600">Cliquez pour changer les images</span>
                    <p class="text-xs text-gray-400 mt-1">PNG, JPG jusqu'à 2MB</p>
                  </label>
                  <p v-if="form.images.length > 0" class="text-xs text-accent-gold mt-2">{{ form.images.length }} nouvelle(s) image(s) sélectionnée(s)</p>
                </div>
              </div>
              
              <div class="flex items-center justify-end space-x-3 pt-4 border-t border-gray-100">
                <button type="button" @click="showEditModal = false" class="px-6 py-2.5 text-gray-600 hover:bg-gray-100 rounded-lg font-bold transition-colors">
                  Annuler
                </button>
                <button type="submit" class="px-6 py-2.5 bg-accent-gold text-white rounded-lg font-bold hover:bg-luxury-gold transition-colors">
                  Modifier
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
        <div v-if="showDeleteModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" @click.self="showDeleteModal = false">
          <div class="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6">
            <h3 class="text-xl font-bold mb-4">Confirmer la suppression</h3>
            <p class="text-gray-600 mb-6">Êtes-vous sûr de vouloir supprimer <strong>{{ selectedProduct?.name }}</strong> ? Cette action est irréversible.</p>
            
            <div class="flex items-center justify-end space-x-3">
              <button @click="showDeleteModal = false" class="px-6 py-2.5 text-gray-600 hover:bg-gray-100 rounded-lg font-bold transition-colors">
                Annuler
              </button>
              <button @click="handleDeleteProduct" class="px-6 py-2.5 bg-red-500 text-white rounded-lg font-bold hover:bg-red-600 transition-colors">
                Supprimer
              </button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>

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
