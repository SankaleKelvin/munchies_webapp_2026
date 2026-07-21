<template>
  <v-main>
    <v-sheet border rounded>
      <v-data-table :headers="headers" :items="restaurantsStore.restaurants">
        <template v-slot:top>
          <v-toolbar flat>
            <v-toolbar-title>
              <v-icon
                color="medium-emphasis"
                icon="mdi-restaurant-multiple"
                size="x-small"
                start
              ></v-icon>

              Restaurants
            </v-toolbar-title>

            <v-btn
              class="me-2"
              prepend-icon="mdi-plus"
              rounded="lg"
              text="Add a Restaurant"
              border
              @click="add"
            ></v-btn>
          </v-toolbar>
        </template>

        <template v-slot:item.title="{ value }">
          <v-chip :text="value" border="thin opacity-25" prepend-icon="mdi-restaurant" label>
            <template v-slot:prepend>
              <v-icon color="medium-emphasis"></v-icon>
            </template>
          </v-chip>
        </template>

        <template v-slot:item.actions="{ item }">
          <div class="d-flex ga-2 justify-end">
            <v-icon
              color="medium-emphasis"
              icon="mdi-pencil"
              size="small"
              @click="restaurantsStore.edit(item.id)"
            ></v-icon>

            <v-icon
              color="medium-emphasis"
              icon="mdi-delete"
              size="small"
              @click="restaurantsStore.confirmDelete(item.id)"
            ></v-icon>
          </div>
        </template>

        <template v-slot:no-data>
          <v-btn
            prepend-icon="mdi-backup-restore"
            rounded="lg"
            text="Reset data"
            variant="text"
            border
            @click="reset"
          ></v-btn>
        </template>
      </v-data-table>
    </v-sheet>

    <v-dialog v-model="restaurantsStore.dialog" max-width="500">
      <v-card
        :subtitle="`${restaurantsStore.isEditing ? 'Update' : 'Create'} your favorite restaurant`"
        :title="`${restaurantsStore.isEditing ? 'Edit' : 'Add'} a Restaurant`"
      >
        <template v-slot:text>
          <v-row>
            <v-col cols="12">
              <v-text-field v-model="restaurantsStore.formModel.name" label="Name"></v-text-field>
            </v-col>

            <v-col cols="12" md="12">
              <v-textarea v-model="restaurantsStore.formModel.description" label="Description"></v-textarea>
            </v-col>
          </v-row>
        </template>

        <v-divider></v-divider>

        <v-card-actions class="bg-surface-light">
          <v-btn text="Cancel" variant="plain" @click="restaurantsStore.dialog = false"></v-btn>

          <v-spacer></v-spacer>

          <v-btn text="Save" @click="restaurantsStore.save"></v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-dialog v-model="restaurantsStore.confirmDialog" max-width="400">
      <v-card>
        <v-card-title class="text-h6">Confirm Delete</v-card-title>

        <v-card-text> Are you sure you want to delete this restaurant? </v-card-text>

        <v-card-actions>
          <v-spacer></v-spacer>

          <v-btn variant="text" @click="restaurantsStore.confirmDialog = false"> Cancel </v-btn>

          <v-btn color="red" @click="restaurantsStore.deleteRestaurant"> Delete </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-main>
</template>
<script setup>
import { onMounted } from 'vue'
import { useRestaurantsStore } from '@/stores/restaurants'

const restaurantsStore = useRestaurantsStore()

const headers = [
  { title: 'ID', key: 'id', align: 'start' },
  { title: 'Name', key: 'name' },
  { title: 'Description', key: 'description' },
  { title: 'Actions', key: 'actions', align: 'end', sortable: false },
]

onMounted(() => {
  restaurantsStore.fetchRestaurants()
})

function add() {
  restaurantsStore.formModel
  restaurantsStore.dialog = true
}
</script>
