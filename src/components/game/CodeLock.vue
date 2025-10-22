<template>
  <div class="code-lock-container">
    <!-- 标题和说明文字 -->
    <div class="lock-info">
      <h2 class="lock-title">第五关：神秘宝箱密码锁</h2>
      <p class="lock-description">请输入4位数字密码解锁宝箱（提示：线索可能藏在之前的关卡中）</p>
    </div>

    <!-- 密码显示区域 -->
    <div class="lock-display">
      <div class="code-inputs">
        <div v-for="(digit, index) in userCode" :key="index" class="code-digit">
          {{ digit || '•' }}
        </div>
      </div>
    </div>

    <!-- 密码错误提示 -->
    <p v-if="showError" class="error-message">密码错误，请重新尝试</p>

    <!-- 数字键盘 -->
    <div class="keypad">
      <div class="keypad-row" v-for="row in [['1', '2', '3'], ['4', '5', '6'], ['7', '8', '9'], ['', '0', '⌫']]" :key="row.join('')">
        <button 
          v-for="key in row" 
          :key="key" 
          @click="handleKeyPress(key)"
          :class="{ 'empty-key': key === '', 'delete-key': key === '⌫' }"
          :disabled="codeSolved"
        >
          {{ key }}
        </button>
      </div>
    </div>

    <!-- 密码正确后的提示（替代alert的更友好方式） -->
    <div v-if="showSuccess" class="success-message">
      ✅ 密码正确！宝箱被成功打开了！
    </div>
  </div>
</template>

<script setup>
import { defineProps, defineEmits, watch, ref } from 'vue';

// 接收外部属性
const props = defineProps({
  codeSolved: {
    type: Boolean,
    default: false
  },
  userCode: {
    type: Array,
    default: () => []
  }
});

// 定义事件
const emit = defineEmits(['code-input', 'code-delete', 'code-solved', 'reset-game']);

// 状态管理
const showError = ref(false);
const showSuccess = ref(false);

// 处理按键点击
const handleKeyPress = (key) => {
  if (props.codeSolved) return;
  
  // 清除错误提示
  showError.value = false;
  
  if (key === '⌫') {
    emit('code-delete');
  } else if (key) {
    if (props.userCode.length < 4) {
      emit('code-input', key);
    }
  }
};

// 监听密码输入验证
watch(
  () => props.userCode,
  (newVal) => {
    const correctCode = ['3', '7', '2', '9']; // 正确密码
    
    if (newVal.length === 4) {
      if (JSON.stringify(newVal) === JSON.stringify(correctCode)) {
        showSuccess.value = true; // 显示成功提示
        emit('code-solved');
      } else {
        showError.value = true; // 显示错误提示
        // 3秒后自动清除错误提示
        setTimeout(() => showError.value = false, 3000);
      }
    }
  },
  { deep: true }
);
</script>

<style scoped>
.code-lock-container {
  max-width: 400px;
  margin: 2rem auto;
  padding: 2rem;
  background-color: #f0e6d2;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.3);
  font-family: 'Georgia', serif;
}

/* 文字说明样式 */
.lock-info {
  text-align: center;
  margin-bottom: 1.5rem;
}

.lock-title {
  color: #5a3d2b;
  margin-bottom: 0.5rem;
  font-size: 1.4rem;
}

.lock-description {
  color: #6d533c;
  font-size: 0.95rem;
  line-height: 1.5;
  margin: 0 0 1rem 0;
}

/* 密码显示区域 */
.lock-display {
  background-color: #3a3a3a;
  padding: 1.5rem;
  border-radius: 8px;
  margin-bottom: 1rem;
}

.code-inputs {
  display: flex;
  gap: 0.8rem;
  justify-content: center;
}

.code-digit {
  width: 45px;
  height: 45px;
  background-color: #fff;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.4rem;
  font-weight: bold;
  box-shadow: inset 0 2px 4px rgba(0,0,0,0.2);
}

/* 提示信息 */
.error-message {
  color: #c73e1d;
  text-align: center;
  margin: 0.5rem 0;
  font-size: 0.9rem;
  animation: shake 0.5s;
}

.success-message {
  background-color: #d4edda;
  color: #155724;
  text-align: center;
  padding: 1rem;
  border-radius: 8px;
  margin-top: 1rem;
  animation: fadeIn 0.5s;
}

/* 数字键盘 */
.keypad {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  margin-top: 1rem;
}

.keypad-row {
  display: flex;
  gap: 0.8rem;
  justify-content: center;
}

.keypad button {
  width: 65px;
  height: 65px;
  border: none;
  border-radius: 8px;
  font-size: 1.2rem;
  cursor: pointer;
  background-color: #8b7d6b;
  color: white;
  transition: all 0.2s;
  box-shadow: 0 2px 4px rgba(0,0,0,0.2);
}

.keypad button:hover {
  background-color: #6d5f4b;
  transform: translateY(-2px);
}

.keypad button:disabled {
  background-color: #b3a99a;
  cursor: not-allowed;
}

.empty-key {
  visibility: hidden;
}

.delete-key {
  background-color: #a0522d !important;
}

.delete-key:hover {
  background-color: #8b4513 !important;
}

/* 动画效果 */
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  20%, 60% { transform: translateX(-5px); }
  40%, 80% { transform: translateX(5px); }
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
</style>