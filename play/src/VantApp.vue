<template>
  <div class="page page--vant">
    <div class="card">
      <p class="eyebrow">xk-utils / vant</p>
      <h1>Vant 组件预览</h1>
      <p class="desc">这里用于本地调试封装组件和通用工具，不会打进最终 npm 包。</p>

      <div class="meta">
        <span>formatMoney: {{ moneyText }}</span>
        <span>formatDate: {{ dateText }}</span>
      </div>

      <div class="actions">
        <XkButton type="info" plain @click="counter -= 1">减少</XkButton>
        <XkButton :before-click="mockRequest" color="#0b8f55" block @click="counter += 1">
          异步点击 +{{ counter === 0 ? 1 : 2 }}
        </XkButton>
      </div>

      <van-cell-group inset>
        <van-cell title="当前点击次数" :value="String(counter)" />
        <van-cell title="过滤后的对象" :label="filteredText" />
      </van-cell-group>
    </div>
  </div>
</template>

<script lang="ts">
import { formatDate, formatMoney, omitEmpty } from '@ziii/xk-utils';
import { XkButton } from '@ziii/xk-utils/vant';
import Vue from 'vue';

export default Vue.extend({
  name: 'VantApp',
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
      return formatMoney(10245.6, { prefix: '¥' });
    },
    dateText(): string {
      return formatDate(new Date(), 'YYYY-MM-DD');
    },
    filteredText(): string {
      return JSON.stringify(
        omitEmpty({
          keyword: 'vant',
          empty: '',
          page: 1
        })
      );
    }
  },
  methods: {
    async mockRequest(): Promise<boolean> {
      await new Promise((resolve) => setTimeout(resolve, 800));
      this.counter += 1;
      return true;
    }
  }
});
</script>

<style>
body {
  margin: 0;
  font-family: 'Helvetica Neue', BlinkMacSystemFont, 'PingFang SC', sans-serif;
  background: linear-gradient(160deg, #f6fff6 0%, #eef7ff 100%);
}

.page {
  min-height: 100vh;
  padding: 24px 16px;
  box-sizing: border-box;
}

.card {
  max-width: 520px;
  margin: 0 auto;
  padding: 24px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.92);
  box-shadow: 0 20px 48px rgba(32, 53, 90, 0.12);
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
  color: #556070;
  line-height: 1.6;
}

.meta {
  display: grid;
  gap: 8px;
  margin: 20px 0;
  color: #253142;
  font-size: 14px;
}

.actions {
  display: grid;
  gap: 12px;
  margin-bottom: 20px;
}
</style>
