<template>
  <OverlayDialog :title="msg.settingsTitle" contrast>
    <template #activator="data">
      <slot name="activator" v-bind="data" />
    </template>

    <Card>
      <TransferDialog>
        <template #activator="{ props: activatorProps }">
          <NavigationCardSection v-bind="activatorProps">
            <Text>
              {{ msg.settingsTransferConfigurationTitle }}
              <template #secondary>
                {{ msg.settingsTransferConfigurationSubtitle }}
              </template>
            </Text>
          </NavigationCardSection>
        </template>
      </TransferDialog>
      <NavigationCardSection @click="reloadRuntime()">
        <Text>
          {{ msg.settingsForceReloadTitle }}
          <template #secondary>
            {{ msg.settingsForceReloadSubtitle }}
          </template>
        </Text>
      </NavigationCardSection>
    </Card>

    <Card>
      <div class="auto-close-section">
        <Text>
          {{ msg.settingsAutoCloseTitle }}
          <template #secondary>
            {{ msg.settingsAutoCloseSubtitle }}
          </template>
        </Text>

        <v-textarea
          v-model="autoCloseNamesText"
          :label="msg.settingsAutoCloseNamesLabel"
          :hint="msg.settingsAutoCloseNamesHint"
          rows="2"
          auto-grow
          persistent-hint
        />

        <v-text-field
          v-model.number="autoCloseKeep"
          type="number"
          min="0"
          :label="msg.settingsAutoCloseKeepLabel"
        />
      </div>
    </Card>
  </OverlayDialog>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

import Card from '@/components/Card/Card.vue'
import NavigationCardSection from '@/components/Card/NavigationCardSection.vue'
import Text from '@/components/Text.vue'
import { useAutoCloseSettings } from '@/composables'
import OverlayDialog from './OverlayDialog.vue'
import TransferDialog from './TransferDialog.vue'

const emit = defineEmits<{
  (e: 'close'): void
}>()

const step = ref('base')

const autoClose = useAutoCloseSettings()

const autoCloseNamesText = computed({
  get: () => autoClose.data.value.names.join('\n'),
  set: value => {
    autoClose.data.value = {
      ...autoClose.data.value,
      names: value
        .split('\n')
        .map(name => name.trim())
        .filter(name => name.length > 0),
    }
  },
})

const autoCloseKeep = computed<number, number | string>({
  get: () => autoClose.data.value.keep,
  set: value => {
    if (value === '' || value === null || value === undefined) return
    const parsed = Number(value)
    if (!Number.isFinite(parsed)) return
    autoClose.data.value = {
      ...autoClose.data.value,
      keep: Math.max(0, Math.floor(parsed)),
    }
  },
})

function reloadRuntime() {
  chrome.runtime.sendMessage('reload')
  window.close()
}

function close() {
  emit('close')
}
</script>

<style scoped>
.settings-dialog {
  background-color: var(--dimmed-background);
}

.auto-close-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 12px;
}
</style>
