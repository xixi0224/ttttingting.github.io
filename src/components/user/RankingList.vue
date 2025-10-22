<template>
    <div class="ranking-list">
        <h2 class="text-2xl font-bold text-treasure-dark mb-6 text-center">
            <i class="fa fa-trophy mr-2 text-treasure-gold"></i>寻宝高手排行榜
        </h2>
        
        <div class="overflow-x-auto">
            <table class="w-full border-collapse">
                <thead>
                    <tr class="bg-treasure-brown text-white">
                        <th class="p-3 text-left rounded-tl-lg">排名</th>
                        <th class="p-3 text-left">用户名</th>
                        <th class="p-3 text-left">完成进度</th>
                        <th class="p-3 text-left rounded-tr-lg">最后活跃</th>
                    </tr>
                </thead>
                <tbody>
                    <tr 
                        v-for="(user, index) in rankings" 
                        :key="user.username"
                        :class="[
                            index % 2 === 0 ? 'bg-gray-50' : 'bg-white',
                            user.username === currentUser ? 'bg-yellow-50' : ''
                        ]"
                    >
                        <td class="p-3 border-b border-gray-200">
                            <span class="flex items-center">
                                <span v-if="index < 3" class="w-6 h-6 flex items-center justify-center rounded-full mr-2" 
                                      :class="index === 0 ? 'bg-treasure-gold text-white' : 
                                             index === 1 ? 'bg-gray-300 text-gray-700' : 
                                             'bg-amber-700 text-white'">
                                    {{ index + 1 }}
                                </span>
                                <span v-else>{{ index + 1 }}</span>
                            </span>
                        </td>
                        <td class="p-3 border-b border-gray-200">
                            <span class="font-medium">{{ user.username }}</span>
                            <span v-if="user.username === currentUser" class="ml-2 text-sm bg-treasure-gold/20 text-treasure-dark px-2 py-0.5 rounded-full">你</span>
                        </td>
                        <td class="p-3 border-b border-gray-200">
                            <div class="w-full bg-gray-200 rounded-full h-2.5">
                                <div class="bg-treasure-gold h-2.5 rounded-full progress-transition" 
                                     :style="{ width: user.progress + '%' }"></div>
                            </div>
                            <span class="text-sm text-gray-600 mt-1 block">{{ user.progress }}%</span>
                        </td>
                        <td class="p-3 border-b border-gray-200 text-sm text-gray-600">
                            {{ user.lastActive }}
                        </td>
                    </tr>
                    <tr v-if="rankings.length === 0">
                        <td colspan="4" class="p-6 text-center text-gray-500">
                            暂无玩家数据
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
        
        <div class="mt-8 text-center">
            <button 
                @click="goToGame" 
                class="bg-treasure-brown hover:bg-treasure-dark text-white font-bold py-2 px-6 rounded-lg transition-all duration-300"
                v-if="currentUser"
            >
                <i class="fa fa-gamepad mr-2"></i>返回游戏
            </button>
            <button 
                @click="goToLogin" 
                class="bg-treasure-gold hover:bg-yellow-600 text-white font-bold py-2 px-6 rounded-lg transition-all duration-300"
                v-if="!currentUser"
            >
                <i class="fa fa-user mr-2"></i>开始游戏
            </button>
        </div>
    </div>
</template>

<script setup>
import { inject } from 'vue';
import { useRouter } from 'vue-router';

const store = inject('store');
const router = useRouter();

const rankings = store.state.rankings;
const currentUser = store.state.user;

const goToGame = () => {
    router.push('/');
};

const goToLogin = () => {
    router.push('/');
};
</script>

<style scoped>
.progress-transition {
    transition: width 0.5s ease-in-out;
}

.ranking-list {
    max-width: 800px;
    margin: 0 auto;
}
</style>