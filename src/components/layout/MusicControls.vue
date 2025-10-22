<template>
    <div class="fixed top-4 right-4 z-20 bg-white/90 p-2 rounded-full shadow-lg flex space-x-2">
        <button 
            class="p-2 rounded-full transition-colors duration-300"
            :class="isPlaying ? 'bg-treasure-gold text-white' : 'bg-gray-300 text-gray-700'"
            @click="$emit('toggle-play')"
        >
            <i :class="isPlaying ? 'fa fa-pause' : 'fa fa-music'"></i>
        </button>
        <button 
            class="p-2 rounded-full bg-gray-300 text-gray-700 hover:bg-gray-400 transition-colors duration-300"
            @click="$emit('toggle-volume')"
        >
            <i :class="volume > 0 ? 'fa fa-volume-up' : 'fa fa-volume-off'"></i>
        </button>
    </div>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue';

// 定义 props
defineProps(['isPlaying', 'volume']);
// 定义 emits（无需手动声明 emit 变量，直接通过 $emit 调用）
defineEmits(['toggle-play', 'toggle-volume']);
</script>