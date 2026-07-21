import { defineStore } from 'pinia'
import axios from 'axios'
import { ref, shallowRef, toRef } from 'vue'

export const useRestaurantsStore = defineStore('restaurants', () => {
  const restaurants = ref([])
  const formModel = ref(createNewRecord())
  const dialog = shallowRef(false)
  const isEditing = toRef(() => !!formModel.value.id)

  const token = localStorage.getItem('token')

  const api = axios.create({
    baseURL: 'http://127.0.0.1:8000/api',
    headers: {
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + token,
    },
  })
  function createNewRecord() {
    return {
      name: '',
      description: '',
    }
  }

  async function fetchRestaurants() {
    try {
      const response = await api.get('/get-restaurants')
      restaurants.value = response.data
    } catch (error) {}
  }

  async function save() {
    if (isEditing.value) {
      console.log('Edit Button clicked')

      try {
        await axios.post(
          `http://127.0.0.1:8000/api/update-restaurant/${formModel.value.id}`,
          formModel.value,
        )
        reset()
      } catch (error) {}
    } else {
      try {
        await axios.post('http://127.0.0.1:8000/api/save-restaurant', formModel.value)
        reset()
      } catch (error) {}
    }

    dialog.value = false
  }

  async function edit(id) {
    try {
      const response = await axios.get(`http://127.0.0.1:8000/api/get-restaurant/${id}`)
      formModel.value = {
        id: response.data.id,
        name: response.data.name,
        description: response.data.description,
      }

      dialog.value = true
    } catch (error) {}
  }

  const itemToDelete = ref(null)
  const confirmDialog = ref(false)

  function confirmDelete(id) {
    itemToDelete.value = id
    console.log('Delete.....', itemToDelete.value)
    confirmDialog.value = true
  }

  async function deleteRestaurant() {
    try {
      await axios.delete(`http://127.0.0.1:8000/api/delete-restaurant/${itemToDelete.value}`)
      reset()
    } catch (error) {}
  }

  function reset() {
    dialog.value = false
    formModel.value = createNewRecord()
    confirmDialog.value = false
    fetchRestaurants()
  }

  return {
    restaurants,
    formModel,
    dialog,
    isEditing,
    fetchRestaurants,
    save,
    reset,
    edit,
    deleteRestaurant,
    itemToDelete,
    confirmDialog,
    confirmDelete,
  }
})
