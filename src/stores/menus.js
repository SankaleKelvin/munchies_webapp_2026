import { defineStore } from 'pinia'
import axios from 'axios'
import { ref, shallowRef, toRef } from 'vue'

export const useMenusStore = defineStore('menus', () => {
  const menus = ref([])
  const formModel = ref(createNewRecord())
  const dialog = shallowRef(false)
  const isEditing = toRef(() => !!formModel.value.id)

  function createNewRecord() {
    return {
      name: '',
      restaurant_id: '',
      category_id: '',
    }
  }

  async function fetchMenus() {
    try {
      const response = await axios.get('http://127.0.0.1:8000/api/get-menus')
      menus.value = response.data
    } catch (error) {}
  }

  async function save() {
    if (isEditing.value) {
      console.log('Edit Button clicked')

      try {
        await axios.post(
          `http://127.0.0.1:8000/api/update-menu/${formModel.value.id}`,
          formModel.value,
        )
        reset()
      } catch (error) {}
    } else {
      try {
        await axios.post('http://127.0.0.1:8000/api/save-menu', formModel.value)
        reset()
      } catch (error) {}
    }

    dialog.value = false
  }

  async function edit(id) {
    try {
      const response = await axios.get(`http://127.0.0.1:8000/api/get-menu/${id}`)
      formModel.value = {
        id: response.data.id,
        name: response.data.name,
        category_id: response.data.category_id,
        restaurant_id: response.data.restaurant_id,
      }

      dialog.value = true
    } catch (error) {}
  }

  const itemToDelete = ref(null)
  const confirmDialog = ref(false)

  function closeDialog(){
    confirmDialog.value = false
    createNewRecord()
  }

  function confirmDelete(id) {    
    itemToDelete.value = id
    confirmDialog.value = true
  }

  async function deleteMenu() {
    try {
      await axios.delete(`http://127.0.0.1:8000/api/delete-menu/${itemToDelete.value}`)
      reset()
    } catch (error) {}
  }

  function reset() {
    dialog.value = false
    formModel.value = createNewRecord()
    confirmDialog.value = false
    fetchMenus()
  }

  return {
    menus,
    formModel,
    dialog,
    isEditing,
    fetchMenus,
    save,
    reset,
    edit,
    deleteMenu,
    itemToDelete,
    confirmDialog,
    confirmDelete,
    closeDialog
  }
})
