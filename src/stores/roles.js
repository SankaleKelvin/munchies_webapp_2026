import { defineStore } from 'pinia'
import axios from 'axios'
import { ref, shallowRef, toRef } from 'vue'

export const useRolesStore = defineStore('roles', () => {
  const roles = ref([])
  const formModel = ref(createNewRecord())
  const dialog = shallowRef(false)
  const isEditing = toRef(() => !!formModel.value.id)

  function createNewRecord() {
    return {
      name: '',
      slug: '',
    }
  }

  async function fetchRoles() {
    try {
      const response = await axios.get('http://127.0.0.1:8000/api/get-roles')
      roles.value = response.data
    } catch (error) {}
  }

  async function save() {
    if (isEditing.value) {
      console.log('Edit Button clicked')

      try {
        await axios.post(
          `http://127.0.0.1:8000/api/update-role/${formModel.value.id}`,
          formModel.value,
        )
        reset()
      } catch (error) {}
    } else {
      try {
        await axios.post('http://127.0.0.1:8000/api/save-role', formModel.value)
        reset()
      } catch (error) {}
    }

    dialog.value = false
  }

  async function edit(id) {
    try {
      const response = await axios.get(`http://127.0.0.1:8000/api/get-role/${id}`)
      formModel.value = {
        id: response.data.id,
        name: response.data.name,
        slug: response.data.slug,
      }

      dialog.value = true
    } catch (error) {}
  }

  const itemToDelete = ref(null)
  const confirmDialog = ref(false)

  function confirmDelete(id) {    
    itemToDelete.value = id
    confirmDialog.value = true
  }

  async function deleteRole() {
    try {
      await axios.delete(`http://127.0.0.1:8000/api/delete-role/${itemToDelete.value}`)
      reset()
    } catch (error) {}
  }

  function reset() {
    dialog.value = false
    formModel.value = createNewRecord()
    confirmDialog.value = false
    fetchRoles()
  }

  return {
    roles,
    formModel,
    dialog,
    isEditing,
    fetchRoles,
    save,
    reset,
    edit,
    deleteRole,
    itemToDelete,
    confirmDialog,
    confirmDelete
  }
})
