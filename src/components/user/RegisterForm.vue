<template>
    <div class="bg-white rounded-xl shadow-lg p-6 md:p-8 w-full max-w-sm">
        <h2 class="text-2xl font-bold text-treasure-dark mb-6 text-center">用户注册</h2>
        
        <div v-if="message" class="p-3 mb-4 rounded-lg" :class="messageType === 'error' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'">
            {{ message }}
        </div>
        
        <div class="mb-4">
            <label class="block text-gray-700 mb-2">用户名</label>
            <input 
                type="text" 
                v-model="username"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-treasure-gold"
                placeholder="请设置用户名"
            >
        </div>
        
        <div class="mb-6">
            <label class="block text-gray-700 mb-2">密码</label>
            <input 
                type="password" 
                v-model="password"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-treasure-gold"
                placeholder="请设置密码"
            >
        </div>
        
        <button 
            @click="handleRegister"
            class="w-full bg-treasure-gold hover:bg-yellow-600 text-white font-bold py-2 px-4 rounded-lg transition duration-300"
        >
            <i class="fa fa-user-plus mr-1"></i> 注册
        </button>
    </div>
</template>

<script setup>
import { inject, ref } from 'vue';

const store = inject('store');
const username = ref('');
const password = ref('');
const message = ref('');
const messageType = ref('error');
const emit = defineEmits(['register-success']);

const handleRegister = () => {
    if (!username.value || !password.value) {
        message.value = '用户名和密码不能为空';
        messageType.value = 'error';
        return;
    }
    
    if (username.value.length < 3) {
        message.value = '用户名长度不能少于3个字符';
        messageType.value = 'error';
        return;
    }
    
    if (password.value.length < 6) {
        message.value = '密码长度不能少于6个字符';
        messageType.value = 'error';
        return;
    }
    
    if (store.register(username.value, password.value)) {
        message.value = '注册成功，正在登录...';
        messageType.value = 'success';
        // 自动登录
        store.login(username.value, password.value);
        setTimeout(() => {
            emit('register-success');
        }, 1000);
    } else {
        message.value = '用户名已存在';
        messageType.value = 'error';
    }
};
</script>