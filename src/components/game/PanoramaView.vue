<template>
    <div class="panorama-container">
        <div class="text-center mb-6">
            <h2 class="text-2xl font-bold text-treasure-dark mb-2">探索地图</h2>
            <p class="text-gray-600">点击地图上的地点开始你的寻宝之旅</p>
        </div>
        
        <!-- 地图容器 -->
        <div class="map-container relative bg-treasure-light rounded-lg border-4 border-treasure-brown p-4 h-96 md:h-[500px] overflow-hidden">
            <!-- 地图背景 -->
            <div class="absolute inset-0 bg-map-pattern opacity-30"></div>
            
            <!-- 古老图书馆 - 左上角 -->
            <div class="location-card absolute top-10 left-10" @click="goToStep(1)">
                <div class="location-pin bg-blue-500">
                    <i class="fa fa-book text-white"></i>
                </div>
                <div class="location-info">
                    <h3>古老图书馆</h3>
                    <p>寻找初始线索和神秘数字</p>
                    <span class="location-status" :class="getStepStatusClass(1)">
                        {{ getStepStatusText(1) }}
                    </span>
                </div>
            </div>
            
            <!-- 解码古老文字 - 右上角 -->
            <div class="location-card absolute top-10 right-10" @click="goToStep(2)">
                <div class="location-pin bg-purple-500">
                    <i class="fa fa-scroll text-white"></i>
                </div>
                <div class="location-info">
                    <h3>解码古老文字</h3>
                    <p>破解地图上的神秘文字</p>
                    <span class="location-status" :class="getStepStatusClass(2)">
                        {{ getStepStatusText(2) }}
                    </span>
                </div>
            </div>
            
            <!-- 迷雾山谷 - 左下角 -->
            <div class="location-card absolute bottom-10 left-10" @click="goToStep(3)">
                <div class="location-pin bg-green-500">
                    <i class="fa fa-cloud text-white"></i>
                </div>
                <div class="location-info">
                    <h3>迷雾山谷</h3>
                    <p>穿越迷雾，寻找正确方向</p>
                    <span class="location-status" :class="getStepStatusClass(3)">
                        {{ getStepStatusText(3) }}
                    </span>
                </div>
            </div>
            
            <!-- 古老神庙 - 右下角 -->
            <div class="location-card absolute bottom-10 right-10" @click="goToStep(4)">
                <div class="location-pin bg-red-500">
                    <i class="fa fa-university text-white"></i>
                </div>
                <div class="location-info">
                    <h3>古老神庙</h3>
                    <p>寻找宝箱并破解密码</p>
                    <span class="location-status" :class="getStepStatusClass(4)">
                        {{ getStepStatusText(4) }}
                    </span>
                </div>
            </div>
            
            <!-- 路径连接线 - 按照关卡顺序连接 -->
            <div class="map-connections">
                <svg class="absolute inset-0 w-full h-full" style="pointer-events: none;">
                    <!-- 图书馆 -> 解码文字 -->
                    <line x1="15%" y1="15%" x2="85%" y2="15%" stroke="#8b5a2b" stroke-width="3" stroke-dasharray="5,5" />
                    <!-- 解码文字 -> 迷雾山谷 -->
                    <line x1="85%" y1="15%" x2="85%" y2="85%" stroke="#8b5a2b" stroke-width="3" stroke-dasharray="5,5" />
                    <!-- 迷雾山谷 -> 古老神庙 -->
                    <line x1="85%" y1="85%" x2="15%" y2="85%" stroke="#8b5a2b" stroke-width="3" stroke-dasharray="5,5" />
                    
                    <!-- 路径箭头标记 -->
                    <polygon points="85,15 82,12 88,12" fill="#8b5a2b" />
                    <polygon points="85,85 82,88 88,88" fill="#8b5a2b" />
                    <polygon points="15,85 12,82 12,88" fill="#8b5a2b" />
                </svg>
            </div>
            
            <!-- 地图装饰元素 -->
            <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div class="w-32 h-32 border-4 border-treasure-gold rounded-full opacity-20"></div>
            </div>
        </div>
        
        <!-- 关卡进度显示 -->
        <div class="mt-6 bg-white/80 rounded-lg p-4 max-w-md mx-auto">
            <div class="flex justify-between items-center mb-2">
                <span class="text-sm font-medium text-gray-700">关卡进度</span>
                <span class="text-sm font-bold text-treasure-dark">{{ gameState.currentStep }}/8</span>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-2.5">
                <div class="bg-treasure-gold h-2.5 rounded-full progress-transition" 
                     :style="{ width: progress + '%' }"></div>
            </div>
        </div>
        
        <div class="text-center mt-8 flex justify-center space-x-4 flex-wrap">
            <button @click="viewProgress" class="bg-treasure-brown hover:bg-treasure-dark text-white font-bold py-2 px-极 rounded-lg transition-all duration-300">
                <i class="fa fa-bar-chart mr-2"></i>查看详细进度
            </button>
            <button @click="resetGame" class="bg-treasure-danger hover:bg-red-700 text-white font-bold py-2 px-6 rounded-lg transition-all duration-300">
                <i class="fa fa-refresh mr-2"></i>重置游戏
            </button>
        </div>
    </div>
</template>

<script setup>
import { inject, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';

const store = inject('store');
const router = useRouter();

// 获取游戏状态
const gameState = computed(() => store.state.gameState);

// 计算进度
const progress = computed(() => Math.round((gameState.value.currentStep / 8) * 100));

// 检查关卡是否可进入
const canAccessStep = (stepId) => {
    const currentStep = gameState.value.currentStep;
    const completedSteps = gameState.value.completedSteps;
    
    // 第一关总是可以进入
    if (stepId === 1) return true;
    
    // 可以进入已完成的关卡或当前关卡的下一关
    return completedSteps.includes(stepId) || stepId === currentStep + 1;
};

// 获取关卡状态类名
const getStepStatusClass = (stepId) => {
    if (gameState.value.completedSteps.includes(stepId)) {
        return 'status-completed';
    } else if (canAccessStep(stepId)) {
        return 'status-accessible';
    } else {
        return 'status-locked';
    }
};

// 获取关卡状态文本
const getStepStatusText = (stepId) => {
    if (gameState.value.completedSteps.includes(stepId)) {
        return '已完成';
    } else if (canAccessStep(stepId)) {
        return '可进入';
    } else {
        return '已锁定';
    }
};

// 进入关卡
const goToStep = (stepId) => {
    if (canAccessStep(stepId)) {
        router.push({ name: 'step', params: { id: stepId } });
    } else {
        let message = '';
        if (stepId > gameState.value.currentStep + 1) {
            message = `请先完成前面的关卡才能进入这个地点！`;
        } else {
            message = '该地点尚未解锁，请按顺序完成前面的关卡！';
        }
        alert(message);
    }
};

const viewProgress = () => {
    const progressValue = Math.round((gameState.value.currentStep / 8) * 100);
    const completedCount = gameState.value.completedSteps.length;
    
    let completedDetails = '';
    if (completedCount > 0) {
        completedDetails = `\n已完成：${gameState.value.completedSteps.length}个地点`;
    }
    
    alert(`当前寻宝进度：${progressValue}%\n当前关卡：第${gameState.value.currentStep}关${completedDetails}`);
};

const resetGame = () => {
    if (confirm('确定要重置游戏进度吗？所有已完成的关卡将被清空。')) {
        store.resetGame();
        alert('游戏已重置，请从古老图书馆开始重新寻宝！');
    }
};

// 确保游戏初始化时第一关是可进入的
onMounted(() => {
    if (gameState.value.currentStep === 1 && !gameState.value.completedSteps.includes(1)) {
        // 确保第一关状态正确
        store.saveGameState();
    }
});
</script>

<style scoped>
.location-card {
    position: absolute;
    cursor: pointer;
    transition: all 0.3s ease;
    z-index: 10;
}

.location-card:hover {
    transform: scale(1.1);
    filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.3));
}

.location-pin {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 8px;
    border: 3px solid white;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
    transition: all 0.3s ease;
}

.location-card:hover .location-pin {
    transform: scale(1.2);
}

.location-info {
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(245, 241, 230, 0.95) 100%);
    padding: 12px;
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    border: 2px solid rgba(139, 90, 43, 0.2);
    min-width: 140px;
    text-align: center;
    backdrop-filter: blur(10px);
}

.location-info h3 {
    font-weight: bold;
    margin-bottom: 6px;
    color: #8b4513;
    font-size: 14px;
}

.location-info p {
    font-size: 11px;
    color: #666;
    margin-bottom: 6px;
    line-height: 1.3;
}

.location-status {
    font-size: 10px;
    padding: 3px 8px;
    border-radius: 12px;
    font-weight: bold;
}

.status-completed {
    background-color: #d4edda;
    color: #155724;
    border: 1px solid #c3e6cb;
}

.status-accessible {
    background-color: #d1ecf1;
    color: #0c5460;
    border: 1px solid #bee5eb;
}

.status-locked {
    background-color: #f8d7da;
    color: #721c24;
    border: 1px solid #f5c6cb;
}

/* 响应式调整 */
@media (max-width: 768px) {
    .location-info {
        min-width: 120px;
        padding: 8px;
    }
    
    .location-info h3 {
        font-size: 12px;
    }
    
    .location-info p {
        font-size: 10px;
    }
    
    .location-pin {
        width: 32px;
        height: 32px;
    }
}

/* 动画效果 */
@keyframes pulse {
    0% { transform: scale(1); }
    50% { transform: scale(1.05); }
    100% { transform: scale(1); }
}

.location-card:not(:hover) .location-pin {
    animation: pulse 3s infinite;
}

.location-card:nth-child(1) .location-pin {
    animation-delay: 0s;
}

.location-card:nth-child(2) .location-pin {
    animation-delay: 0.5s;
}

.location-card:nth-child(3) .location-pin {
    animation-delay: 1s;
}

.location-card:nth-child(4) .location-pin {
    animation-delay: 1.5s;
}
</style>