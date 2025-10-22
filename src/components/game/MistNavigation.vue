<template>
    <div class="mist-navigation">
        <div class="flex justify-between items-center mb-4 flex-wrap gap-2">
            <h2 class="text-2xl font-bold text-treasure-dark">
                <i class="fa fa-tree mr-2"></i>穿越迷雾山谷
            </h2>
            <button @click="$emit('reset-game')" class="bg-treasure-danger hover:bg-red-700 text-white font-bold py-1 px-4 rounded-lg transition-all duration-300 text-sm">
                <i class="fa fa-refresh mr-1"></i>重置游戏
            </button>
        </div>
        
        <div class="rounded-lg overflow-hidden border-4 border-treasure-brown mb-4">
            
        </div>
        
        <div class="bg-gray-50 p-4 rounded-lg border border-gray-200 mb-6">
            <p class="text-gray-700 leading-relaxed mb-4">
                前往神庙的路上必须穿过一片常年被浓雾笼罩的山谷。雾气浓重，能见度不足三米，方向难以辨认。你注意到路边有三块不同形状的石头，上面分别刻着太阳、月亮和星星的图案。
            </p>
            
            <div class="text-center mb-4" v-if="!mistNavigated">
                <button @click="handleNavigate" class="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg transition-all duration-300">
                    <i class="fa fa-compass mr-2"></i>根据星辰指引方向
                </button>
            </div>
            
            <div class="bg-green-50 p-4 rounded-lg border border-green-200" v-if="mistNavigated">
                <p class极="text-green-700 leading-relaxed">
                    <i class="fa fa-check-circle text-treasure-success mr-2"></i>
                    你按照星辰的指引前行，成功穿过了迷雾山谷。眼前豁然开朗，古老神庙的轮廓在远处隐约可见...
                </p>
            </div>
        </div>
    </div>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue';

const props = defineProps(['mistNavigated']);
const emit = defineEmits(['navigate-success', 'reset-game']);

const handleNavigate = () => {
    // 触发导航成功事件
    emit('navigate-success');
};
</script>