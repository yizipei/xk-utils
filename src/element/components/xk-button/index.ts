import { Button as ElButton } from 'element-ui';
import Vue, { CreateElement, VNode } from 'vue';

import './index.css';

interface XkBeforeClick {
  (event: MouseEvent): boolean | void | Promise<boolean | void>;
}

const XkButton = Vue.extend({
  name: 'XkElementButton',
  inheritAttrs: false,
  props: {
    type: {
      type: String,
      default: 'primary'
    },
    size: {
      type: String,
      default: 'medium'
    },
    plain: {
      type: Boolean,
      default: false
    },
    round: {
      type: Boolean,
      default: false
    },
    circle: {
      type: Boolean,
      default: false
    },
    icon: {
      type: String,
      default: ''
    },
    nativeType: {
      type: String,
      default: 'button'
    },
    disabled: {
      type: Boolean,
      default: false
    },
    loading: {
      type: Boolean,
      default: false
    },
    autoLoading: {
      type: Boolean,
      default: true
    },
    clickThrottle: {
      type: Boolean,
      default: true
    },
    throttleWait: {
      type: Number,
      default: 500
    },
    beforeClick: {
      type: Function as unknown as () => XkBeforeClick | undefined,
      default: undefined
    }
  },
  data() {
    return {
      innerLoading: false,
      lastClickAt: 0
    };
  },
  computed: {
    mergedLoading(): boolean {
      return this.loading || this.innerLoading;
    }
  },
  methods: {
    async handleClick(event: MouseEvent): Promise<void> {
      if (this.disabled || this.mergedLoading) {
        return;
      }

      const now = Date.now();
      if (this.clickThrottle && now - this.lastClickAt < this.throttleWait) {
        return;
      }

      this.lastClickAt = now;

      if (!this.beforeClick) {
        this.$emit('click', event);
        return;
      }

      try {
        const result = this.beforeClick(event);
        if (result && typeof (result as Promise<unknown>).then === 'function') {
          if (this.autoLoading) {
            this.innerLoading = true;
          }

          const resolved = await result;
          if (resolved === false) {
            return;
          }
        } else if (result === false) {
          return;
        }

        this.$emit('click', event);
      } finally {
        this.innerLoading = false;
      }
    }
  },
  render(h: CreateElement): VNode {
    const listeners = {
      ...this.$listeners,
      click: this.handleClick
    };

    return h(
      ElButton as unknown as string,
      {
        class: [
          'xk-element-button',
          {
            'is-disabled': this.disabled,
            'is-pending': this.mergedLoading
          }
        ],
        attrs: this.$attrs,
        props: {
          type: this.type,
          size: this.size,
          plain: this.plain,
          round: this.round,
          circle: this.circle,
          icon: this.icon,
          nativeType: this.nativeType,
          disabled: this.disabled,
          loading: this.mergedLoading
        },
        on: listeners
      },
      this.$slots.default
    );
  }
});

export default XkButton;
