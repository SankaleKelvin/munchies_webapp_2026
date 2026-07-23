import { defineStore } from 'pinia'
import axios from 'axios'
import { ref, shallowRef, toRef } from 'vue'

export const useUsersStore = defineStore('users', () => {
  const users = ref([])
  const formModel = ref(createNewRecord())
  const dialog = shallowRef(false)
  const isEditing = toRef(() => !!formModel.value.id)

  const token = localStorage.getItem('token');
  const api = axios.create({
    baseURL: "http://127.0.0.1:8000/api",
    headers:{
      "Content-Type":"application/json",
      "Authorization":"Bearer "+token
    }
  })

  function createNewRecord() {
    return {
      name: '',
      email: '',
      password: '',
      password_confirmation: '',
      user_image: '',
      role_id: '',
    }
  }

  async function fetchUsers() {
    try {
      const response = await api.get('/get-users')
      users.value = response.data
    } catch (error) {}
  }

  async function save() {
    if (isEditing.value) {
      console.log('Edit Button clicked')

      try {
        await api.post(
          `/update-user/${formModel.value.id}`,
          formModel.value,
        )
        reset()
      } catch (error) {}
    } else {
      try {
        await axios.post('http://127.0.0.1:8000/api/save-user', formModel.value, {
          headers:{
            "Content-Type":"multipart/form-data",
            "Authorization":"Bearer "+token
          }
        })
        reset()
      } catch (error) {}
    }

    dialog.value = false
  }

  async function edit(id) {
    try {
      const response = await api.get(`/get-user/${id}`)
      formModel.value = {
        id: response.data.id,
        name: response.data.name,
        email: response.data.email,
        password: response.data.password,
        password_confirmation: response.data.password_confirmation,
        user_image: response.data.user_image,
        role_id: response.data.role_id,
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

  async function deleteUser() {
    try {
      await api.delete(`/delete-user/${itemToDelete.value}`)
      reset()
    } catch (error) {}
  }

  function reset() {
    dialog.value = false
    formModel.value = createNewRecord()
    confirmDialog.value = false
    fetchUsers()
  }

  return {
    users,
    formModel,
    dialog,
    isEditing,
    fetchUsers,
    save,
    reset,
    edit,
    deleteUser,
    itemToDelete,
    confirmDialog,
    confirmDelete,
    closeDialog
  }
})
