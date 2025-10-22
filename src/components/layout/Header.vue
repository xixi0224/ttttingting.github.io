<template>
    <header class="text-center mb-8">
        <h1 class="text-[clamp(2rem,5vw,3rem)] font-adventure font-bold text-treasure-dark text-shadow">
            🏴‍☠️ 寻宝历险记
        </h1>
        
        <div v-if="store.state.user" class="mt-2 flex justify-center items-center gap-4 flex-wrap">
            <span class="text-gray-600">欢迎, {{ store.state.user }}</span>
            <button @click="goToRanking" class="text-treasure-brown hover:underline">
                <i class="fa fa-trophy mr-1"></i>排行榜
            </button>
            <button @click="logout" class="text-treasure-danger hover:underline">
                <i class="fa fa-sign-out mr-1"></i>退出
            </button>
        </div>
        
        <div v-else-if="$route.name === 'ranking'" class="mt-2">
            <button @click="goToLogin" class="text-treasure-brown hover:underline">
                <i class="fa fa-user mr-1"></i>登录/注册
            </button>
        </div>
    </header>
</template>

<script setup>
import { inject } from 'vue';
import { useRouter } from 'vue-router';

const store = inject('store');
const router = useRouter();

const goToRanking = () => {
    router.push('/ranking');
};

const goToLogin = () => {
    router.push('/');
};

const logout = () => {
    store.logout();
    router.push('/');
};
</script>