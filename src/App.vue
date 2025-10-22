<template>
    <div class="relative">
        <!-- 背景图 -->
        <div class="fixed inset-0 z-0 opacity-20">
            <img src="https://bpic.588ku.com/back_list_pic/21/07/09/3f107590b0499265cf6970f9f609eec5.jpg" 
                 alt="古老地图背景" class="w-full h-full object-cover">
        </div>

        <!-- 音乐控制 -->
        <MusicControls 
            :is-playing="store.state.isMusicPlaying"
            :volume="store.state.volume"
            @toggle-play="store.toggleMusic"
            @toggle-volume="store.toggleVolume"
        />

        <div class="container mx-auto px-4 py-8 relative z-10 max-w-6xl">
            <Header />
            
            <!-- 未登录状态 -->
            <div v-if="!store.state.user && $route.name !== 'ranking'" class="bg-white/90 rounded-xl shadow-xl p-8">
                <div class="flex flex-col md:flex-row gap-6 justify-center">
                    <LoginForm @login-success="handleLogin" />
                    <RegisterForm @register-success="handleRegister" />
                </div>
            </div>
            
            <!-- 已登录内容 -->
            <main v-else class="bg-white/90 rounded-xl shadow-xl p-6 md:p-8">
                <router-view />
            </main>
            
            <Footer />
        </div>
    </div>
</template>

<script setup>
import { inject, ref } from 'vue';
import { useRouter } from 'vue-router';

const store = inject('store');
const router = useRouter();
const message = ref('');

const handleLogin = () => {
    router.push('/');
};

const handleRegister = () => {
    router.push('/');
};
</script>