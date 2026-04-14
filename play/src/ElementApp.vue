<template>
  <div class="page page--element">
    <div class="card">
      <p class="eyebrow">xk-utils / element</p>
      <h1>Element 组件预览</h1>
      <p class="desc">这里演示后台项目接入方式，以及封装按钮的点击节流和异步 loading。</p>

      <div class="meta">
        <span>formatMoney: {{ moneyText }}</span>
        <span>dateRange: {{ rangeText }}</span>
      </div>

      <div class="actions">
        <XkButton type="default" @click="counter -= 1">减少</XkButton>
        <XkButton :before-click="mockRequest" type="primary" round @click="counter += 2">
          异步确认 +2
        </XkButton>
      </div>

      <el-descriptions :column="1" border title="当前状态">
        <el-descriptions-item label="点击次数">{{ counter }}</el-descriptions-item>
        <el-descriptions-item label="数组去重">{{ uniqueText }}</el-descriptions-item>
      </el-descriptions>
    </div>
  </div>
</template>

<script lang="ts">
import { formatDateRange, formatMoney, uniqueArray } from '@ziii/xk-utils';
import { XkButton } from '@ziii/xk-utils/element';
import Vue from 'vue';

export default Vue.extend({
  name: 'ElementApp',
  components: {
    XkButton
  },
  data() {
    return {
      counter: 0
    };
  },
  computed: {
    moneyText(): string {
      return formatMoney(12890, { prefix: '¥' });
    },
    rangeText(): string {
      return formatDateRange([new Date(), new Date(Date.now() + 86400000)]);
    },
    uniqueText(): string {
      return uniqueArray(['a', 'a', 'b', 'c']).join(', ');
    }
  },
  methods: {
    async mockRequest(): Promise<boolean> {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      return true;
    }
  }
});
</script>

<style>
body {
  margin: 0;
  font-family: 'Helvetica Neue', BlinkMacSystemFont, 'PingFang SC', sans-serif;
  background:
    radial-gradient(circle at top left, rgba(7, 163, 135, 0.14), transparent 30%),
    linear-gradient(180deg, #f6f8fb 0%, #eef2f7 100%);
}

.page {
  min-height: 100vh;
  padding: 32px 20px;
  box-sizing: border-box;
}

.card {
  max-width: 760px;
  margin: 0 auto;
  padding: 28px;
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.95);
  box-shadow: 0 22px 50px rgba(27, 39, 71, 0.1);
}

.eyebrow {
  margin: 0 0 8px;
  color: #0b8f55;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

h1 {
  margin: 0;
  font-size: 30px;
}

.desc {
  margin: 12px 0 0;
  color: #5d697a;
  line-height: 1.6;
}

.meta {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  margin: 22px 0;
  color: #253142;
  font-size: 14px;
}

.actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 24px;
}
</style>
