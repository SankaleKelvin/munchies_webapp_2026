<template>
  <v-main>
    <v-sheet border rounded>
      <v-data-table :headers="headers" :items="usersStore.users">
        <template v-slot:top>
          <v-toolbar flat>
            <v-toolbar-title>
              <v-icon
                color="medium-emphasis"
                icon="mdi-user-multiple"
                size="x-small"
                start
              ></v-icon>

              Users
            </v-toolbar-title>

            <v-btn
              class="me-2"
              prepend-icon="mdi-plus"
              rounded="lg"
              text="Add a User"
              border
              @click="add"
            ></v-btn>
          </v-toolbar>
        </template>

        <template v-slot:item.title="{ value }">
          <v-chip :text="value" border="thin opacity-25" prepend-icon="mdi-user" label>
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
              @click="usersStore.edit(item.id)"
            ></v-icon>

            <v-icon
              color="medium-emphasis"
              icon="mdi-delete"
              size="small"
              @click="usersStore.confirmDelete(item.id)"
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

    <v-dialog v-model="usersStore.dialog" max-width="500">
      <v-card
        :subtitle="`${usersStore.isEditing ? 'Update' : 'Create'} your favorite user`"
        :title="`${usersStore.isEditing ? 'Edit' : 'Add'} a User`"
      >
        <template v-slot:text>
          <v-row>
            <v-col cols="12">
              <v-text-field v-model="usersStore.formModel.name" label="Name"></v-text-field>
            </v-col>
            <v-col cols="12">
              <v-text-field
                v-model="usersStore.formModel.email"
                label="Email"
                type="email"
              ></v-text-field>
            </v-col>

            <v-file-input
              v-model="usersStore.formModel.user_image"
              accept="image/png, image/jpg, image/jpeg"
              placeholder="Upload your image"
              label="User Photo"
              outlined
            ></v-file-input>

            <v-col cols="12">
              <v-text-field
                v-model="usersStore.formModel.password"
                label="Password"
                type="password"
              ></v-text-field>
            </v-col>
            <v-col cols="12">
              <v-text-field
                v-model="usersStore.formModel.password_confirmation"
                label="Confirm Password"
                type="password"
              ></v-text-field>
            </v-col>

            <v-col cols="12" md="12">
              <v-select
                v-model="usersStore.formModel.role_id"
                :items="rolesStore.roles"
                item-title="name"
                item-value="id"
                label="Choose a Role"
                clearable
              ></v-select>
            </v-col>
          </v-row>
        </template>

        <v-divider></v-divider>

        <v-card-actions class="bg-surface-light">
          <v-btn text="Cancel" variant="plain" @click="usersStore.dialog = false"></v-btn>

          <v-spacer></v-spacer>

          <v-btn text="Save" @click="usersStore.save"></v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-dialog v-model="usersStore.confirmDialog" max-width="400">
      <v-card>
        <v-card-title class="text-h6">Confirm Delete</v-card-title>

        <v-card-text> Are you sure you want to delete this user? </v-card-text>

        <v-card-actions>
          <v-spacer></v-spacer>

          <v-btn variant="text" @click="usersStore.closeDialog"> Cancel </v-btn>

          <v-btn color="red" @click="usersStore.deleteUser"> Delete </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-main>
</template>
<script setup>
import { onMounted } from 'vue'
import { useUsersStore } from '@/stores/users'
import { useRolesStore } from '@/stores/roles'

const usersStore = useUsersStore()
const rolesStore = useRolesStore()

const headers = [
  { title: 'ID', key: 'id', align: 'start' },
  { title: 'Name', key: 'name' },
  { title: 'Email', key: 'email' },
  { title: 'Image', key: 'user_image' },
  { title: 'Role', key: 'role_name' },
  { title: 'Actions', key: 'actions', align: 'end', sortable: false },
]

onMounted(() => {
  usersStore.fetchUsers()
  rolesStore.fetchRoles()
})

function add() {
  usersStore.formModel
  usersStore.dialog = true
}
</script>
