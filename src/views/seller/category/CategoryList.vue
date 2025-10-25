<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import Search from '../../../assets/search.svg'
import AddIcon from '../../../assets/sidebar/add.svg'
import DeleteIcon from '../../../assets/seller/editmeal/delete.svg'
import EditIcon from '../../../assets/profile/pencil-edit-button.svg'
import AddCategoryModal from './AddCategoryModal.vue'
import DeleteCategoryModal from './DeleteCategoryModal.vue'
import api from '../../../services/axiosInstance'
import Loader from '../../../components/MyLoader.vue'
import { useToast } from 'vue-toastification'
const toast = useToast()
interface Category {
  id: number
  name: string
  isPersonal?: boolean
}
const searchQuery = ref('')
const categories = ref<Category[]>([])
const editingCategory = ref<number | null>(null)
const editedCategoryName = ref('')
const editErrorMessage = ref<{ [key: string]: string }>({})
const deleteErrorMessage = ref<string>()

const showModal = ref(false)
const showDeleteModal = ref(false)
const isLoading = ref(true)
const categoryIdToDelete = ref<number | undefined>(undefined)
const fetchCategories = async () => {
  try {
    const personalResponse = await api.get('/sellers/categories')
    const personalCategories = personalResponse.data.map((category: Category) => ({
      ...category,
      isPersonal: true
    }))
    const allResponse = await api.get('/category')
    const allCategories = allResponse.data.map((category: Category) => ({
      ...category,
      isPersonal: false
    }))

    // Merge and prioritize personal categories
    const uniqueAllCategories = allCategories.filter(
      (category: Category) =>
        !personalCategories.some(
          (personalCategory: Category) => personalCategory.id === category.id
        )
    )

    categories.value = [...personalCategories, ...uniqueAllCategories]
  } catch (error) {
    console.error('Error fetching categories:', error)
  } finally {
    isLoading.value = false
  }
}
const filteredCategories = computed(() => {
  return categories.value.filter((category: Category) =>
    category.name.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})

const editCategory = (category: Category) => {
  editingCategory.value = category.id
  editedCategoryName.value = category.name
  editErrorMessage.value = {}
}
const showEditToast = ref(false)
const saveCategory = async (id: number) => {
  try {
    await api.put(`sellers/categories/${id}`, {
      name: capitalizeFirstLetter(editedCategoryName.value.trim())
    })
    const category = categories.value.find((cat) => cat.id === id)
    if (category && editedCategoryName.value) {
      category.name = capitalizeFirstLetter(editedCategoryName.value)
    }
    if (editedCategoryName.value !== category!.name) {
      showEditToast.value = true
    }

    if (showEditToast.value) {
      toast.success('Category updated successfully')
      showEditToast.value = false
    }

    editingCategory.value = null
    editedCategoryName.value = ''
  } catch (error: any) {
    if (error.response && error.response.status === 422) {
      error.response.data.message.forEach((item: any) => {
        editErrorMessage.value[item.property] = item.message
      })
    } else {
      editErrorMessage.value['general'] = 'Error in adding category'
      toast.error('Failed to update Category')
    }
  }
}
const cancelEdit = () => {
  editingCategory.value = null
  editedCategoryName.value = ''
  editErrorMessage.value = {}
}
const confirmDeleteCategory = async (id: number) => {
  try {
    await api.delete(`sellers/categories/${id}`)
    categories.value = categories.value.filter((cat) => cat.id !== id)
    toast.success('Category deleted successfully')
    closeDeleteModal()
  } catch (error: any) {
    if (error.response && error.response.status === 422) {
      deleteErrorMessage.value = error.response.data.message[0].constraints.name
    } else {
      deleteErrorMessage.value = 'Error in deleting category'
      toast.error('Failed to delete Category')
    }
  }
}
function capitalizeFirstLetter(word: string) {
  if (!word) return ''
  return word.charAt(0).toUpperCase() + word.slice(1)
}
const openAddModal = () => {
  showModal.value = true
}
const closeAddModal = () => {
  showModal.value = false
}
const openDeleteModal = (id: number) => {
  categoryIdToDelete.value = id
  showDeleteModal.value = true
}

const closeDeleteModal = () => {
  showDeleteModal.value = false
  categoryIdToDelete.value = undefined
  deleteErrorMessage.value = ''
}
onMounted(fetchCategories)
</script>

<template>
  <div class="w-full h-[calc(100vh-83px)] bg-[#FFF5F0] relative">
    <div
      class="add-new absolute right-4 md:right-[4%] flex items-center gap-0 justify-center cursor-pointer bg-blue-500 hover:bg-blue-700 text-white rounded p-2 py-1.7"
      @click="openAddModal"
    >
      <AddIcon />
      <p>Add New</p>
    </div>
    <div v-if="isLoading" class="fixed inset-0 flex justify-center items-center z-50 bg-gray-200 bg-opacity-75">
      <Loader />
    </div>
    <div v-else class="w-full md:w-3/4 min-h-96 rounded-md p-3 mx-auto pt-10">
      <div class="search-bar w-[60%] md:w-full mb-4 flex items-center gap-1 relative">
        <Search class="absolute right-3" />
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search categories"
          class="w-full px-4 py-2 border border-gray-500 rounded-md"
        />
      </div>
      <div class="table-container">
        <div v-if="filteredCategories.length === 0" class="flex items-center justify-center mt-4">
          <p class="text-gray-600">No result found</p>
        </div>
        <div v-else class="overflow-y-auto max-h-[calc(100vh-210px)] relative">
          <table class="w-full border-separate">
            <thead class="sticky top-0 bg-gray-200">
              <tr>
                <th class="p-3 border">Sno.</th>
                <th class="p-3 border">Category Name</th>
                <th class="p-3 border">Actions</th>
              </tr>
            </thead>

            <tbody class="bg-white divide-y divide-gray-400">
              <tr
                v-for="(category, index) in filteredCategories"
                :key="category.id"
                class="hover:bg-gray-100 text-center"
              >
                <td class="px-4 py-3 whitespace-nowrap">{{ index + 1 }}</td>
                <td class="px-4 py-3 whitespace-nowrap">
                  <template v-if="editingCategory === category.id">
                    <input v-model="editedCategoryName" class="border px-2 py-1 w-[80%]" />
                    <p v-if="editErrorMessage.name" class="text-red-500 text-xs">
                      {{ editErrorMessage.name }}
                    </p>
                  </template>
                  <template v-else>
                    {{ category.name }}
                  </template>
                </td>
                <td class="px-4 py-3 whitespace-nowrap">
                  <div v-if="category.isPersonal">
                    <div v-if="editingCategory === category.id" class="flex gap-3 justify-center">
                      <button
                        @click="saveCategory(category.id)"
                        class="bg-green-500 hover:bg-green-700 text-sm text-white px-2 py-1 rounded"
                      >
                        Save
                      </button>
                      <button
                        @click="cancelEdit"
                        class="bg-red-500 hover:bg-red-700 text-sm text-white px-2 py-1 rounded"
                      >
                        Cancel
                      </button>
                    </div>
                    <div v-else class="flex gap-4 justify-center items-center">
                    
                      <EditIcon @click="editCategory(category)" class="fill-blue-600 h-4 w-4 cursor-pointer"/>
                    
                      <DeleteIcon @click="openDeleteModal(category.id)" class="h-6 w-6 cursor-pointer" />
                    </div>
                  </div>
                  <div v-else class="flex gap-4 justify-center items-center">
                     <EditIcon class="fill-blue-600 h-4 w-4 cursor-not-allowed opacity-25"/>
                      <DeleteIcon class="h-6 w-6 cursor-not-allowed opacity-25" />

                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <AddCategoryModal v-if="showModal" @close="closeAddModal" @categoryAdded="fetchCategories" />
      <DeleteCategoryModal
        v-if="showDeleteModal"
        :categoryId="categoryIdToDelete"
        :error="deleteErrorMessage"
        @confirmDelete="confirmDeleteCategory"
        @closeDeleteModal="closeDeleteModal"
      />
    </div>
  </div>
</template>

<style scoped>
.add-new {
  top: 2.5rem;
}

thead.sticky {
  position: sticky;
  z-index: 1;
  /* background-color: #f3f3f3; */
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}
.overflow-y-auto::-webkit-scrollbar {
  width: 4px;
}

.overflow-y-auto::-webkit-scrollbar-thumb {
  background-color: rgb(206, 203, 203);
  border-radius: 4px;
}
@media (max-width: 768px) {
  .overflow-y-auto::-webkit-scrollbar {
    width: 0;
  }
}
</style>
