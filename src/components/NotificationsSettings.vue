<template>
  <div>
    <h2 class="text-2xl mb-4">Notification</h2>
    <form class="space-y-4 mx-auto">
      <div>
        <label>
          <input type="checkbox" v-model="notifications.email" />
          <span>Email</span>
        </label>
        <label>
          <input type="checkbox" v-model="notifications.sms" />
          <span>SMS</span>
        </label>
      </div>
      <button type="submit" class="btn-primary" @click.prevent="save">Save</button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { useNotifications } from '@/composables/useNotifications'
import { useSettings } from '@/composables/useSettings'

const { notifications } = useSettings()

const { addNotification } = useNotifications()

const save = () => {
  addNotification('Notification Settings Saved Successfully!!!')
}
</script>
