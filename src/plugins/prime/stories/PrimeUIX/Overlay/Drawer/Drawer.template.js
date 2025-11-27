import Drawer from 'primevue/drawer';
import Button from 'primevue/button';
import { ref } from 'vue';

export const Template = (args) => ({
  components: { Drawer, Button },
  setup() {
    const visible = ref(false);
    return { args, visible };
  },
  template: `
<div>
  <Button label="Show Drawer" @click="visible = true" />
  <Drawer v-model:visible="visible" v-bind="args">
    <template #header>
      <h3>Drawer Header</h3>
    </template>
    <p>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
      Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
    </p>
  </Drawer>
</div>
`,
});

export const TemplatePositions = (args) => ({
  components: { Drawer, Button },
  setup() {
    const visibleLeft = ref(false);
    const visibleRight = ref(false);
    const visibleTop = ref(false);
    const visibleBottom = ref(false);
    
    return { args, visibleLeft, visibleRight, visibleTop, visibleBottom };
  },
  template: `
<div :style="{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '15px' }">
  <Button label="Left" @click="visibleLeft = true" />
  <Button label="Right" @click="visibleRight = true" />
  <Button label="Top" @click="visibleTop = true" />
  <Button label="Bottom" @click="visibleBottom = true" />

  <Drawer v-model:visible="visibleLeft" position="left" v-bind="args">
    <template #header>
      <h3>Left Drawer</h3>
    </template>
    <p>Drawer positioned at left</p>
  </Drawer>
  
  <Drawer v-model:visible="visibleRight" position="right" v-bind="args">
    <template #header>
      <h3>Right Drawer</h3>
    </template>
    <p>Drawer positioned at right</p>
  </Drawer>
  
  <Drawer v-model:visible="visibleTop" position="top" v-bind="args">
    <template #header>
      <h3>Top Drawer</h3>
    </template>
    <p>Drawer positioned at top</p>
  </Drawer>
  
  <Drawer v-model:visible="visibleBottom" position="bottom" v-bind="args">
    <template #header>
      <h3>Bottom Drawer</h3>
    </template>
    <p>Drawer positioned at bottom</p>
  </Drawer>
</div>
`,
});

