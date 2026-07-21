import { defineStore } from 'pinia'
import axios from 'axios'
import { ref, shallowRef, toRef } from 'vue'

export const useCategoriesStore = defineStore('categories', () => {
  const categories = ref([])
  const formModel = ref(createNewRecord())
  const dialog = shallowRef(false)
  const isEditing = toRef(() => !!formModel.value.id)

  const token = localStorage.getItem('token')

  const api = axios.create({
    baseURL: 'http://127.0.0.1:8000/api',
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer "+token
    }
  })

  function createNewRecord() {
    return {
      name: '',
    }
  }

  async function fetchCategories() {
    try {
      const response = await api.get(`/get-categories`)
      categories.value = response.data
      console.log("Hey man check the categories", response.data)
    } catch (error) {}
  }

  async function save() {
    if (isEditing.value) {
      console.log('Edit Button clicked')

      try {
        await api.post(
          `/update-category/${formModel.value.id}`,
          formModel.value,
        )
        reset()
      } catch (error) {}
    } else {
      try {
        await api.post('/save-category', formModel.value)
        reset()
      } catch (error) {}
    }

    dialog.value = false
  }

  async function edit(id) {
    try {
      const response = await api.get(`/get-category/${id}`)
      formModel.value = {
        id: response.data.id,
        name: response.data.name,
      }

      dialog.value = true
    } catch (error) {}
  }

  const itemToDelete = ref(null)
  const confirmDialog = ref(false)

  function confirmDelete(id) {    
    itemToDelete.value = id
    console.log("Delete.....", itemToDelete.value)
    confirmDialog.value = true
  }

  async function deleteCategory() {
    try {
      await api.delete(`/delete-category/${itemToDelete.value}`)
      reset()
    } catch (error) {}
  }

  function reset() {
    dialog.value = false
    formModel.value = createNewRecord()
    confirmDialog.value = false
    fetchCategories()
  }

  return {
    categories,
    formModel,
    dialog,
    isEditing,
    fetchCategories,
    save,
    reset,
    edit,
    deleteCategory,
    itemToDelete,
    confirmDialog,
    confirmDelete
  }
})
