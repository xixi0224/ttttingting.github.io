<template>
    <div>
        <div class="flex justify-between items-center mb-4 flex-wrap gap-2">
            <h2 class="text-2xl font-bold text-treasure-dark">
                <i class="fa fa-bomb mr-2"></i>解除机关陷阱
            </h2>
            <button @click="$emit('reset-game')" class="bg-treasure-danger hover:bg-red-700 text-white font-bold py-1 px-4 rounded-lg transition-all duration-300 text-sm">
                <i class="fa fa-refresh mr-1"></i>重置游戏
            </button>
        </div>
        <div class="rounded-lg overflow-hidden border-4 border-treasure-brown mb-6 relative">
            <img src="https://img1.baidu.com/it/u=1340103966,1414782503&fm=253&fmt=auto&app=138&f=JPEG?w=569&h=275" 
                 alt="神庙中的机关陷阱" class="w-full h-64 md:h-72 object-cover"
                 v-if="!trapDisarmed">
            <img src="https://img1.baidu.com/it/u=1816333824,832534077&fm=253&fmt=auto&app=120&f=JPEG?w=1024&h=768" 
                 alt="已解除的机关陷阱" class="w-full h-64 md:h-72 object-cover"
                 v-else>
        </div>
        
        <div class="bg-gray-50 p-5 rounded-lg border border-gray-200 mb-6">
            <p class="text-gray-700 leading-relaxed mb-6">
                当你试图完全打开宝箱时，周围的墙壁突然发出声响，几排箭筒从墙内伸出，瞄准了你的位置！你迅速观察四周，发现墙壁上有一个隐藏的红色开关。
            </p>
            
            <div class="text-center mb-6" v-if="!trapDisarmed">
                <button @click="handleDisarm" class="trap-button">
                    <i class="fa fa-hand-paper-o mr-2"></i>按下红色开关解除陷阱
                </button>
            </div>
            
            <div class="bg-green-50 p-4 rounded-lg border border-green-200" v-if="trapDisarmed">
                <p class="text-green-700 leading-relaxed">
                    <i class="fa fa-check-circle text-treasure-success mr-2"></i>
                    你果断按下开关，听到机关收回的声音，箭筒缓缓退回到墙壁中。陷阱被成功解除，你现在可以安全地打开宝箱了！
                </p>
            </div>
        </div>

        <!-- 陷阱解除成功弹窗 -->
        <div v-if="showSuccessModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div class="bg-white rounded-lg max-w-md w-full">
                <div class="p-4 border-b">
                    <h3 class="text-xl font-bold text-treasure-dark">陷阱解除成功！</h3>
                </div>
                <div class="p-4">
                    <img src="https://img0.baidu.com/it/u=3246104820,779685178&fm=253&fmt=auto&app=138&f=JPEG?w=474&h=316" 
                         alt="陷阱解除后的安全场景" class="w-full h-48 object-cover rounded mb-4">
                    <p class="text-gray-700">
                        随着开关被按下，神庙内传来一阵机械运转的声音，所有的箭筒都缩回了墙壁，地面的暗门也重新闭合。
                        你成功化解了古老神庙的防御机制，现在可以安全地继续探索了！
                    </p>
                </div>
                <div class="p-4 border-t text-right">
                    <button @click="showSuccessModal = false" class="bg-treasure-gold hover:bg-treasure-brown text-white px-4 py-2 rounded-lg transition">
                        继续前进
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { defineProps, defineEmits, ref } from 'vue';

const props = defineProps(['trapDisarmed']);
const emit = defineEmits(['trap-disarmed', 'reset-game']);
const showSuccessModal = ref(false);

const handleDisarm = () => {
    emit('trap-disarmed');
    showSuccessModal.value = true; // 触发弹窗显示
};
</script>