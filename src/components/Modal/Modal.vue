<template>
  <transition name="modal">
    <div v-if="show" class="modal" @click="handleBackdropClick">
      <div class="modal__backdrop"></div>

      <div class="modal__wrapper">
        <div class="modal__container" @click.stop>
          <!-- Header -->
          <div v-if="$slots.header || title" class="modal__header">
            <slot name="header">
              <h3 class="modal__title">{{ title }}</h3>
            </slot>
            <button
              v-if="showClose"
              class="modal__close"
              @click="close"
            >
              &times;
            </button>
          </div>

          <!-- Body -->
          <div class="modal__body">
            <slot></slot>
          </div>

          <!-- Footer -->
          <div v-if="$slots.footer" class="modal__footer">
            <slot name="footer"></slot>
          </div>
        </div>
      </div>
    </div>
  </transition>
</template>

<script>
export default {
  name: 'Modal',

  props: {
    /**
     * Whether to show the modal
     */
    show: {
      type: Boolean,
      default: false,
    },

    /**
     * Modal title (alternative to header slot)
     */
    title: {
      type: String,
      default: '',
    },

    /**
     * Whether to show close button
     */
    showClose: {
      type: Boolean,
      default: true,
    },

    /**
     * Whether clicking backdrop closes modal
     */
    closeOnBackdrop: {
      type: Boolean,
      default: true,
    },
  },

  watch: {
    show(newVal) {
      if (newVal) {
        document.body.style.overflow = 'hidden'
      } else {
        document.body.style.overflow = ''
      }
    },
  },

  beforeDestroy() {
    document.body.style.overflow = ''
  },

  methods: {
    close() {
      this.$emit('close')
    },

    handleBackdropClick() {
      if (this.closeOnBackdrop) {
        this.close()
      }
    },
  },
}
</script>

<style scoped>
.modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal__backdrop {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
}

.modal__wrapper {
  position: relative;
  max-width: 90%;
  max-height: 90%;
}

.modal__container {
  background: white;
  border-radius: 12px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
  min-width: 300px;
  max-width: 500px;
  overflow: hidden;
}

.modal__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px;
  border-bottom: 1px solid #eee;
}

.modal__title {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: #333;
}

.modal__close {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  background: transparent;
  border: none;
  border-radius: 50%;
  font-size: 24px;
  color: #999;
  cursor: pointer;
  transition: all 0.2s;
}

.modal__close:hover {
  background: #f5f5f5;
  color: #333;
}

.modal__body {
  padding: 24px;
}

.modal__footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding: 16px 24px;
  border-top: 1px solid #eee;
  background: #fafafa;
}

/* Transitions */
.modal-enter-active {
  animation: fadeIn 0.2s ease;
}

.modal-enter-active .modal__container {
  animation: slideIn 0.3s ease;
}

.modal-leave-active {
  animation: fadeOut 0.2s ease;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes fadeOut {
  from { opacity: 1; }
  to { opacity: 0; }
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(-20px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
</style>
