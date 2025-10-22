<template>
    <div class="step-view">
        <!-- 进度条 -->
        <div class="h-3 bg-gray-200 rounded-full mb-8 overflow-hidden">
            <div class="h-full bg-treasure-gold progress-transition" :style="{ width: progress + '%' }"></div>
        </div>

        <!-- 步骤导航信息 -->
        <div class="flex justify-between items-center mb-6 flex-wrap gap-2">
            <span class="text-treasure-brown font-semibold">
                第 {{ currentStep }} 关 / 共 8 关
            </span>
            <span class="text-sm text-gray-600 italic">
                {{ stepTitles[currentStep - 1] }}
            </span>
        </div>

        <div class="min-h-[500px]">
            <!-- 步骤1：获取初始线索 -->
            <div v-if="currentStep === 1" class="step-transition">
                <div class="flex justify-between items-center mb-4 flex-wrap gap-2">
                    <h2 class="text-2xl font-bold text-treasure-dark">
                        <i class="fa fa-map-o mr-2"></i>获取初始线索
                    </h2>
                    <button @click="resetGame" class="bg-treasure-danger hover:bg-red-700 text-white font-bold py-1 px-4 rounded-lg transition-all duration-300 text-sm">
                        <i class="fa fa-refresh mr-1"></i>重置游戏
                    </button>
                </div>
                <div class="rounded-lg overflow-hidden border-4 border-treasure-brown mb-4">
                    <!-- 图片占位符 -->
                </div>
                <div class="rounded-lg overflow-hidden border-4 border-treasure-brown mb-6">
                    <img src="https://gimg2.baidu.com/image_search/src=http%3A%2F%2Fimage109.360doc.com%2FDownloadImg%2F2018%2F08%2F0223%2F140194857_4_20180802111556185.jpg&refer=http%3A%2F%2Fimage109.360doc.com&app=2002&size=f9999,10000&q=a80&n=0&g=0n&fmt=auto?sec=1761544601&t=e578a6e7402817b93a2d443f8d218e28" 
                         alt="古老图书馆内部" class="w-full h-64 md:h-80 object-cover">
                </div>
                <div class="bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <p class="text-gray-700 leading-relaxed">
                        你来到了一座古老的图书馆，空气中弥漫着纸张和灰尘的味道。在一个不起眼的角落，你发现了一本被遗忘的古籍。翻开泛黄的书页，里面夹着一张神秘的地图碎片和一张字条，上面写着"记住数字：3、7、2、9"...
                    </p>
                </div>
            </div>

            <!-- 步骤2：解码古老文字 -->
            <div v-if="currentStep === 2" class="step-transition">
                <div class="flex justify-between items-center mb-4 flex-wrap gap-2">
                    <h2 class="text-2xl font-bold text-treasure-dark">
                        <i class="fa fa-book mr-2"></i>解码古老文字
                    </h2>
                    <button @click="resetGame" class="bg-treasure-danger hover:bg-red-700 text-white font-bold py-1 px-4 rounded-lg transition-all duration-300 text-sm">
                        <i class="fa fa-refresh mr-1"></i>重置游戏
                    </button>
                </div>
                <div class="rounded-lg overflow-hidden border-4 border-treasure-brown mb-4">
                    <!-- 图片占位符 -->
                </div>
                <div class="rounded-lg overflow-hidden border-4 border-treasure-brown mb-6">
                    <img src="https://patchwiki.biligame.com/images/eldenring/6/66/g0knf2jqmyq88fi0yw3gn91dmbquvb4.png" 
                         alt="古老密码卷轴" class="w-full h-64 md:h-80 object-cover">
                </div>
                <div class="bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <p class="text-gray-700 leading-relaxed">
                        地图碎片上刻着难以理解的古老文字。你花费了一些时间研究，终于破解了其中的奥秘。文字指向了一座隐藏在山谷中的古老神庙，据说那里藏有不为人知的宝藏...
                    </p>
                </div>
            </div>

            <!-- 步骤3：穿越迷雾山谷 -->
            <div v-if="currentStep === 3" class="step-transition">
                <div class="rounded-lg overflow-hidden border-4 border-treasure-brown mb-6">
                    <img src="https://t9.baidu.com/it/u=3759388910,1471051118&fm=193" 
                         alt="迷雾笼罩的神秘山谷" class="w-full h-64 md:h-80 object-cover">
                </div>
                <MistNavigation 
                    :mist-navigated="mistNavigated"
                    @navigate-success="handleMistNavigation"
                />
            </div>

            <!-- 步骤4：搜索古老神庙 -->
            <div v-if="currentStep === 4" class="step-transition">
                <div class="flex justify-between items-center mb-4 flex-wrap gap-2">
                    <h2 class="text-2xl font-bold text-treasure-dark">
                        <i class="fa fa-university mr-2"></i>搜索古老神庙
                    </h2>
                    <button @click="resetGame" class="bg-treasure-danger hover:bg-red-700 text-white font-bold py-1 px-4 rounded-lg transition-all duration-300 text-sm">
                        <i class="fa fa-refresh mr-1"></i>重置游戏
                    </button>
                </div>
                <div class="rounded-lg overflow-hidden border-4 border-treasure-brown mb-4">
                    <!-- 图片占位符 -->
                </div>
                <div class="rounded-lg overflow-hidden border-4 border-treasure-brown mb-6">
                    <img src="https://t7.baidu.com/it/u=3072172841,1551554256&fm=193" 
                         alt="古老神庙入口" class="w-full h-64 md:h-80 object-cover">
                </div>
                <div class="bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <p class="text-gray-700 leading-relaxed">
                        经过长途跋涉，你终于找到了这座被遗忘的神庙。神庙入口布满藤蔓，显得神秘而危险。你小心翼翼地进入神庙，在主厅的中央，发现了一个刻有神秘花纹的金属宝箱，宝箱上有一个四位数的密码锁...
                    </p>
                </div>
            </div>

            <!-- 步骤5：破解箱子密码 -->
            <div v-if="currentStep === 5" class="step-transition">
                <CodeLock 
                    :code-solved="codeSolved"
                    :user-code="userCode"
                    @code-input="handleCodeInput"
                    @code-delete="handleCodeDelete"
                    @code-solved="handleCodeSolved"
                    @reset-game="resetGame"
                />
            </div>

            <!-- 步骤6：解除机关陷阱 -->
            <div v-if="currentStep === 6" class="step-transition">
                <TrapDisarm 
                    :trap-disarmed="trapDisarmed"
                    @trap-disarmed="handleTrapDisarm"
                    @reset-game="resetGame"
                />
            </div>

            <!-- 步骤7：辨认宝藏真伪 -->
            <div v-if="currentStep === 7" class="step-transition">
                <div class="flex justify-between items-center mb-4 flex-wrap gap-2">
                    <h2 class="text-2xl font-bold text-treasure-dark">
                        <i class="fa fa-diamond mr-2"></i>辨认宝藏真伪
                    </h2>
                    <button @click="resetGame" class="bg-treasure-danger hover:bg-red-700 text-white font-bold py-1 px-4 rounded-lg transition-all duration-300 text-sm">
                        <i class="fa fa-refresh mr-1"></i>重置游戏
                    </button>
                </div>
                <div class="rounded-lg overflow-hidden border-4 border-treasure-brown mb-4">
                    <!-- 图片占位符 -->
                </div>
                <div class="rounded-lg overflow-hidden border-4 border-treasure-brown mb-6">
                    <img src="https://img0.baidu.com/it/u=641155547,191080357&fm=253&fmt=auto&app=138&f=JPEG?w=500&h=500" 
                         alt="装满宝藏的密室" class="w-full h-64 md:h-80 object-cover">
                </div>
                <div class="bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <p class="text-gray-700 leading-relaxed">
                        你安全地打开了宝箱，里面闪闪发光的物品让你惊叹不已。有黄金雕像、镶嵌宝石的项链和数十枚古老金币。你仔细检查了这些物品，发现它们都刻有相同的古老铭文，确认这是真正的古代宝藏，而非仿制品...
                    </p>
                </div>
            </div>

            <!-- 步骤8：带走宝藏 -->
            <div v-if="currentStep === 8" class="step-transition">
                <div class="flex justify-between items-center mb-4 flex-wrap gap-2">
                    <h2 class="text-2xl font-bold text-treasure-dark">
                        <i class="fa fa-truck mr-2"></i>带走宝藏
                    </h2>
                    <button @click="resetGame" class="bg-treasure-danger hover:bg-red-700 text-white font-bold py-1 px-4 rounded-lg transition-all duration-300 text-sm">
                        <i class="fa fa-refresh mr-1"></i>重置游戏
                    </button>
                </div>
                <div class="rounded-lg overflow-hidden border-4 border-treasure-brown mb-4">
                    <!-- 图片占位符 -->
                </div>
                <div class="rounded-lg overflow-hidden border-4 border-treasure-brown mb-6">
                    <img src="https://t7.baidu.com/it/u=408421417,3233508540&fm=193" 
                         alt="最终宝藏" class="w-full h-64 md:h-80 object-cover golden-glow">
                </div>
                <div class="bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <p class="text-gray-700 leading-relaxed">
                        宝藏虽然沉重，但你早有准备。你使用带来的绳索和简易滑轮装置，小心翼翼地将宝藏从神庙中运出。阳光照耀在黄金和宝石上，散发出耀眼的光芒。经过重重困难，你终于成功将这份珍贵的古代宝藏带了出来...
                    </p>
                </div>
                
                <div class="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg text-center">
                    <h3 class="text-xl font-bold text-green-700 mb-2">恭喜你完成所有寻宝任务！</h3>
                    <p class="text-green-600">你成功找到了失落的古代宝藏！</p>
                </div>
            </div>
        </div>

        <!-- 导航按钮 -->
        <div class="flex justify-between mt-8 flex-wrap gap-4">
            <button @click="backToMap" class="bg-gray-500 hover:bg-gray-600 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 flex items-center">
                <i class="fa fa-map mr-2"></i> 返回地图
            </button>
            <button @click="prevStep" 
                    :disabled="currentStep <= 1"
                    :class="currentStep <= 1 ? 'opacity-50 cursor-not-allowed' : 'bg-gray-300 hover:bg-gray-400'"
                    class="text-gray-800 font-bold py-3 px-6 rounded-lg transition-all duration-300 flex items-center">
                <i class="fa fa-arrow-left mr-2"></i> 上一关
            </button>
            <button @click="nextStep" 
                    :disabled="currentStep >= 8"
                    :class="currentStep >= 8 ? 'opacity-50 cursor-not-allowed' : 'bg-treasure-gold hover:bg-treasure-brown'"
                    class="text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 flex items-center">
                下一关 <i class="fa fa-arrow-right ml-2"></i>
            </button>
        </div>
    </div>
</template>

<script setup>
import { inject, ref, computed, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import MistNavigation from './MistNavigation.vue';
import CodeLock from './CodeLock.vue';
import TrapDisarm from './TrapDisarm.vue';

const store = inject('store');
const route = useRoute();
const router = useRouter();

// 当前步骤
const currentStep = ref(parseInt(route.params.id) || 1);

// 密码输入状态
const userCode = ref([]);

// 步骤标题
const stepTitles = [
    "获取初始线索", "解码古老文字", "穿越迷雾山谷", 
    "搜索古老神庙", "破解箱子密码", "解除机关陷阱", 
    "辨认宝藏真伪", "带走宝藏"
];

// 计算属性
const progress = computed(() => (currentStep.value / 8) * 100);
const mistNavigated = computed(() => store.state.gameState.mistNavigated);
const codeSolved = computed(() => store.state.gameState.codeSolved);
const trapDisarmed = computed(() => store.state.gameState.trapDisarmed);

// 监听路由参数变化
watch(
    () => route.params.id,
    (newId) => {
        currentStep.value = parseInt(newId) || 1;
    }
);

// 方法
const backToMap = () => {
    router.push('/');
};

const prevStep = () => {
    if (currentStep.value > 1) {
        const newStep = currentStep.value - 1;
        router.push({ name: 'step', params: { id: newStep } });
    }
};

const nextStep = () => {
    if (currentStep.value >= 8) return;
    
    const newStep = currentStep.value + 1;
    
    // 更新游戏状态
    const completedSteps = [...store.state.gameState.completedSteps];
    if (!completedSteps.includes(currentStep.value)) {
        completedSteps.push(currentStep.value);
    }
    
    store.updateGameState({
        currentStep: newStep,
        completedSteps
    });
    
    // 导航到下一步
    router.push({ name: 'step', params: { id: newStep } });
};

const resetGame = () => {
    if (confirm('确定要重置游戏进度吗？所有已完成的关卡将被清空。')) {
        store.resetGame();
        router.push('/');
    }
};

// 子组件回调
const handleMistNavigation = () => {
    console.log('迷雾导航完成！');
    
    // 更新游戏状态
    store.updateGameState({ 
        mistNavigated: true 
    });
    
    // 显示成功消息
    alert('✅ 你按照星辰的指引前行，成功穿过了迷雾山谷！');
};

const handleCodeInput = (num) => {
    if (userCode.value.length < 4) {
        userCode.value = [...userCode.value, num];
    }
};

const handleCodeDelete = () => {
    if (userCode.value.length > 0) {
        userCode.value = userCode.value.slice(0, -1);
    }
};

const handleCodeSolved = () => {
    store.updateGameState({ codeSolved: true });
};

const handleTrapDisarm = () => {
    store.updateGameState({ trapDisarmed: true });
};
</script>

<style scoped>
.progress-transition {
    transition: width 0.5s ease-in-out;
}

.step-transition {
    transition: all 0.4s ease-out;
}
</style>