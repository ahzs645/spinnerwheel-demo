<template>
  <Modal
    :show="show"
    title="Share Spinner Wheel"
    @close="$emit('close')"
  >
    <div class="share-modal">
      <p class="share-modal__text">
        Share this link with others to let them use your spinner wheel:
      </p>

      <div class="share-modal__input-group">
        <input
          ref="input"
          type="text"
          class="share-modal__input"
          :value="shareUrl"
          readonly
          @focus="selectAll"
        />
        <button
          class="share-modal__copy-btn"
          :class="{ '--copied': copied }"
          @click="copyToClipboard"
        >
          {{ copied ? 'Copied!' : 'Copy' }}
        </button>
      </div>
    </div>

    <template #footer>
      <button class="share-modal__close-btn" @click="$emit('close')">
        Close
      </button>
    </template>
  </Modal>
</template>

<script>
import Modal from './Modal.vue'
import { gaTrackEvent, getShareableUrl } from '../../utils/helpers'

export default {
  name: 'ShareModal',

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
     * Custom share URL (defaults to generated shareable URL)
     */
    url: {
      type: String,
      default: '',
    },
  },

  data() {
    return {
      copied: false,
      shareUrl: '',
    }
  },

  computed: {
    entries() {
      return this.$store.getters['wheel/entries']
    },
  },

  watch: {
    show: {
      immediate: true,
      async handler(newVal) {
        if (newVal) {
          this.copied = false
          await this.updateShareUrl()
        }
      },
    },
    entries: {
      async handler() {
        if (this.show) {
          await this.updateShareUrl()
        }
      },
    },
  },

  methods: {
    async updateShareUrl() {
      if (this.url) {
        this.shareUrl = this.url
      } else {
        this.shareUrl = await getShareableUrl(this.entries)
      }
    },

    selectAll() {
      this.$refs.input.select()
    },

    async copyToClipboard() {
      try {
        // Try modern clipboard API first
        if (navigator.clipboard) {
          await navigator.clipboard.writeText(this.shareUrl)
        } else {
          // Fallback to execCommand
          this.$refs.input.select()
          document.execCommand('copy')
        }

        this.copied = true
        gaTrackEvent('Spinner Wheel Page', 'Spinner Wheel > Copy share link > Success')

        // Reset copied state after 2 seconds
        setTimeout(() => {
          this.copied = false
        }, 2000)
      } catch (err) {
        console.error('Failed to copy:', err)
      }
    },
  },
}
</script>

<style scoped>
.share-modal__text {
  margin: 0 0 16px 0;
  color: #666;
  font-size: 14px;
}

.share-modal__input-group {
  display: flex;
  gap: 8px;
}

.share-modal__input {
  flex: 1;
  padding: 12px 16px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 14px;
  color: #333;
  background: #f9f9f9;
}

.share-modal__input:focus {
  outline: none;
  border-color: #667eea;
}

.share-modal__copy-btn {
  padding: 12px 24px;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  min-width: 100px;
}

.share-modal__copy-btn:hover {
  background: #5a6fd6;
}

.share-modal__copy-btn.--copied {
  background: #4caf50;
}

.share-modal__close-btn {
  padding: 10px 24px;
  background: #f5f5f5;
  color: #333;
  border: none;
  border-radius: 8px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.share-modal__close-btn:hover {
  background: #e0e0e0;
}
</style>
