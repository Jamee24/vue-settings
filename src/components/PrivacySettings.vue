<template>
  <div>
    <h2 class="text-2xl mb-4">Notification</h2>
    <form class="space-y-4 mx-auto">
      <div>
        <label>
          <input type="checkbox" v-model="privacy.searchEngineIndexing" />
          <span>Search Engine Indexing</span>
        </label>
      </div>
      <div>
        <label>Visibility</label>
        <select v-model="privacy.visibility">
          <option value="public">Public</option>
          <option value="private">Private</option>
        </select>
      </div>
      <button type="submit" class="btn-primary" @click.prevent="save">Save</button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { useNotifications } from '@/composables/useNotifications'
import { useSettings } from '@/composables/useSettings'

const { privacy } = useSettings()

const { addNotification } = useNotifications()

const save = () => {
  addNotification('Privacy Settings Saved Successfully!!!')
}
</script>
