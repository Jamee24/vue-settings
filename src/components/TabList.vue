<template>
    <button class="p-4 border-b-2 cursor-pointer" :class="{ 'border-transparent': !isActive, 'text-blue-600 border-b-blue-600': isActive }" @click="$emit('click')">
        {{ tab.key }}
    </button>
</template>

<script setup lang="ts">
import type { Tab, TabKey } from '@/types';
import { computed } from 'vue';

const isActive = computed(() => props.currentTab === props.tab.key)

const props = defineProps<{
    currentTab: TabKey,
    tab: Tab
}>();
defineEmits<{
    click: []
}>();
</script>