<template>
  <v-main>
    <v-sheet border rounded>
      <v-data-table :headers="headers" :items="rolesStore.roles">
        <template v-slot:top>
          <v-toolbar flat>
            <v-toolbar-title>
              <v-icon
                color="medium-emphasis"
                icon="mdi-role-multiple"
                size="x-small"
                start
              ></v-icon>

              Roles
            </v-toolbar-title>

            <v-btn
              class="me-2"
              prepend-icon="mdi-plus"
              rounded="lg"
              text="Add a Role"
              border
              @click="add"
            ></v-btn>
          </v-toolbar>
        </template>

        <template v-slot:item.title="{ value }">
          <v-chip :text="value" border="thin opacity-25" prepend-icon="mdi-role" label>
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
              @click="rolesStore.edit(item.id)"
            ></v-icon>

            <v-icon
              color="medium-emphasis"
              icon="mdi-delete"
              size="small"
              @click="rolesStore.confirmDelete(item.id)"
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

    <v-dialog v-model="rolesStore.dialog" max-width="500">
      <v-card
        :subtitle="`${rolesStore.isEditing ? 'Update' : 'Create'} your favorite role`"
        :title="`${rolesStore.isEditing ? 'Edit' : 'Add'} a Role`"
      >
        <template v-slot:text>
          <v-row>
            <v-col cols="12">
              <v-text-field v-model="rolesStore.formModel.name" label="Name"></v-text-field>
            </v-col>

            <v-col cols="12" md="12">
              <v-text-field v-model="rolesStore.formModel.slug" label="Slug"></v-text-field>
            </v-col>
          </v-row>
        </template>

        <v-divider></v-divider>

        <v-card-actions class="bg-surface-light">
          <v-btn text="Cancel" variant="plain" @click="rolesStore.dialog = false"></v-btn>

          <v-spacer></v-spacer>

          <v-btn text="Save" @click="rolesStore.save"></v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-dialog v-model="rolesStore.confirmDialog" max-width="400">
      <v-card>
        <v-card-title class="text-h6">Confirm Delete</v-card-title>

        <v-card-text> Are you sure you want to delete this role? </v-card-text>

        <v-card-actions>
          <v-spacer></v-spacer>

          <v-btn variant="text" @click="rolesStore.confirmDialog = false"> Cancel </v-btn>

          <v-btn color="red" @click="rolesStore.deleteRole"> Delete </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-main>
</template>
<script setup>
import { onMounted } from 'vue'
import { useRolesStore } from '@/stores/roles'

const rolesStore = useRolesStore()

const headers = [
  { title: 'ID', key: 'id', align: 'start' },
  { title: 'Name', key: 'name' },
  { title: 'Slug', key: 'slug' },
  { title: 'Actions', key: 'actions', align: 'end', sortable: false },
]

onMounted(() => {
  rolesStore.fetchRoles()
})

function add() {
  rolesStore.formModel
  rolesStore.dialog = true
}
</script>
