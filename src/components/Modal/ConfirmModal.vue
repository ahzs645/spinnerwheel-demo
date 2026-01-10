<template>
  <Modal
    :show="show"
    :title="title"
    @close="$emit('close')"
  >
    <div class="confirm-modal">
      <p class="confirm-modal__message">{{ message }}</p>
    </div>

    <template #footer>
      <button class="confirm-modal__cancel-btn" @click="$emit('close')">
        {{ cancelText }}
      </button>
      <button
        class="confirm-modal__confirm-btn"
        :class="`--${variant}`"
        @click="confirm"
      >
        {{ confirmText }}
      </button>
    </template>
  </Modal>
</template>

<script>
import Modal from './Modal.vue'

export default {
  name: 'ConfirmModal',

  components: {
    Modal,
  },

  props: {
    /**
     * Whether to show the modal
     */
    show: {
      type: Boolean,
      default: false,
    },

    /**
     * Modal title
     */
    title: {
      type: String,
      default: 'Confirm',
    },

    /**
     * Confirmation message
     */
    message: {
      type: String,
      default: 'Are you sure?',
    },

    /**
     * Confirm button text
     */
    confirmText: {
      type: String,
      default: 'OK',
    },

    /**
     * Cancel button text
     */
    cancelText: {
      type: String,
      default: 'Cancel',
    },

    /**
     * Button variant: 'primary', 'danger'
     */
    variant: {
      type: String,
      default: 'primary',
      validator: (value) => ['primary', 'danger'].includes(value),
    },
  },

  methods: {
    confirm() {
      this.$emit('confirm')
      this.$emit('close')
    },
  },
}
</script>

<style scoped>
.confirm-modal__message {
  margin: 0;
  color: #333;
  font-size: 15px;
  line-height: 1.5;
}

.confirm-modal__cancel-btn {
  padding: 10px 24px;
  background: #f5f5f5;
  color: #333;
  border: none;
  border-radius: 8px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.confirm-modal__cancel-btn:hover {
  background: #e0e0e0;
}

.confirm-modal__confirm-btn {
  padding: 10px 24px;
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.confirm-modal__confirm-btn.--primary {
  background: #667eea;
}

.confirm-modal__confirm-btn.--primary:hover {
  background: #5a6fd6;
}

.confirm-modal__confirm-btn.--danger {
  background: #f44336;
}

.confirm-modal__confirm-btn.--danger:hover {
  background: #d32f2f;
}
</style>
