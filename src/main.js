import { createApp } from 'vue';
import { createRouter, createWebHashHistory } from 'vue-router';
import App from './App.vue';
import './style.css';

// 布局组件
import Header from './components/layout/Header.vue';
import Footer from './components/layout/Footer.vue';
import MusicControls from './components/layout/MusicControls.vue';

// 游戏组件
import PanoramaView from './components/game/PanoramaView.vue';
import StepView from './components/game/StepView.vue';
import CodeLock from './components/game/CodeLock.vue';
import TrapDisarm from './components/game/TrapDisarm.vue';
import MistNavigation from './components/game/MistNavigation.vue';

// 用户组件
import LoginForm from './components/user/LoginForm.vue';
import RegisterForm from './components/user/RegisterForm.vue';
import RankingList from './components/user/RankingList.vue';

// 全局状态管理
const store = {
    state: {
        user: JSON.parse(localStorage.getItem('treasureUser')) || null,
        users: JSON.parse(localStorage.getItem('treasureUsers')) || {},
        gameState: JSON.parse(localStorage.getItem('treasureGameState')) || {
            currentStep: 1,
            completedSteps: [],
            trapDisarmed: false,
            mistNavigated: false,
            codeSolved: false,
            startTime: null
        },
        rankings: [],
        isMusicPlaying: true,
        volume: 0.5,
        backgroundAudio: null
    },
    
    // 用户管理
    login(username, password) {
        if (this.state.users[username] && this.state.users[username].password === password) {
            this.state.user = username;
            this.state.gameState = this.state.users[username].gameState || this.state.gameState;
            localStorage.setItem('treasureUser', JSON.stringify(username));
            return true;
        }
        return false;
    },
    
    register(username, password) {
        if (this.state.users[username]) return false;
        this.state.users[username] = {
            password,
            gameState: {...this.state.gameState},
            lastActive: new Date().toLocaleString()
        };
        localStorage.setItem('treasureUsers', JSON.stringify(this.state.users));
        return true;
    },
    
    logout() {
        this.saveGameState();
        this.state.user = null;
        localStorage.removeItem('treasureUser');
    },
    
    // 游戏状态管理
    saveGameState() {
        localStorage.setItem('treasureGameState', JSON.stringify(this.state.gameState));
        if (this.state.user) {
            this.state.users[this.state.user].gameState = { ...this.state.gameState };
            this.state.users[this.state.user].lastActive = new Date().toLocaleString();
            localStorage.setItem('treasureUsers', JSON.stringify(this.state.users));
        }
    },
    
    updateGameState(newState) {
        console.log('更新游戏状态:', newState);
        this.state.gameState = { ...this.state.gameState, ...newState };
        this.saveGameState();
        this.updateRankings();
    },
    
    resetGame() {
        this.state.gameState = {
            currentStep: 1,
            completedSteps: [],
            trapDisarmed: false,
            mistNavigated: false,
            codeSolved: false,
            startTime: new Date().getTime()
        };
        this.saveGameState();
        this.updateRankings();
    },
    
    // 排行榜管理
    updateRankings() {
        this.state.rankings = Object.entries(this.state.users)
            .map(([username, data]) => ({
                username,
                progress: Math.round((data.gameState.currentStep / 8) * 100),
                lastActive: data.lastActive
            }))
            .sort((a, b) => b.progress - a.progress || new Date(b.lastActive) - new Date(a.lastActive));
    },
    
    // 音频管理
    initAudio() {
        this.state.backgroundAudio = new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3');
        this.state.backgroundAudio.loop = true;
        this.state.backgroundAudio.volume = this.state.volume;
        this.updateAudio();
    },
    
    toggleMusic() {
        this.state.isMusicPlaying = !this.state.isMusicPlaying;
        this.updateAudio();
    },
    
    toggleVolume() {
        this.state.volume = this.state.volume > 0 ? 0 : 0.5;
        this.updateAudio();
    },
    
    updateAudio() {
        if (this.state.backgroundAudio) {
            this.state.backgroundAudio.volume = this.state.volume;
            if (this.state.isMusicPlaying && this.state.volume > 0) {
                this.state.backgroundAudio.play().catch(e => console.log('音频播放失败:', e));
            } else {
                this.state.backgroundAudio.pause();
            }
        }
    }
};

// 路由配置
const router = createRouter({
    history: createWebHashHistory(),
    routes: [
        { path: '/', name: 'game', component: PanoramaView },
        { path: '/ranking', name: 'ranking', component: RankingList },
        { path: '/step/:id', name: 'step', component: StepView, props: true }
    ]
});

// 初始化应用
const app = createApp(App);
app.use(router);

// 全局注册组件
app.component('Header', Header);
app.component('Footer', Footer);
app.component('MusicControls', MusicControls);
app.component('LoginForm', LoginForm);
app.component('RegisterForm', RegisterForm);

// 提供全局状态
app.provide('store', store);

// 挂载应用
app.mount('#app');

// 初始化数据
store.initAudio();
store.updateRankings();