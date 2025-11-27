import Dialog from 'primevue/dialog';
import Button from 'primevue/button';
import { ref } from 'vue';

export const Template = (args) => ({
  components: { Dialog, Button },
  setup() {
    const visible = ref(false);
    return { args, visible };
  },
  template: `
<div>
  <Button label="Show Dialog" @click="visible = true" />
  <Dialog v-model:visible="visible" v-bind="args">
    <p>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
      Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
    </p>
  </Dialog>
</div>
`,
});

export const TemplateWithFooter = (args) => ({
  components: { Dialog, Button },
  setup() {
    const visible = ref(false);
    return { args, visible };
  },
  template: `
<div>
  <Button label="Show Dialog" @click="visible = true" />
  <Dialog v-model:visible="visible" v-bind="args">
    <p>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
      Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
    </p>
    <template #footer>
      <Button label="Cancel" variant="outlined" severity="secondary" @click="visible = false" />
      <Button label="Save" @click="visible = false" />
    </template>
  </Dialog>
</div>
`,
});

export const TemplatePositions = (args) => ({
  components: { Dialog, Button },
  setup() {
    const visibleTop = ref(false);
    const visibleBottom = ref(false);
    const visibleLeft = ref(false);
    const visibleRight = ref(false);
    const visibleTopLeft = ref(false);
    const visibleTopRight = ref(false);
    const visibleBottomLeft = ref(false);
    const visibleBottomRight = ref(false);
    
    return { args, visibleTop, visibleBottom, visibleLeft, visibleRight, visibleTopLeft, visibleTopRight, visibleBottomLeft, visibleBottomRight };
  },
  template: `
<div :style="{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '15px' }">
  <Button label="Top" @click="visibleTop = true" />
  <Button label="Bottom" @click="visibleBottom = true" />
  <Button label="Left" @click="visibleLeft = true" />
  <Button label="Right" @click="visibleRight = true" />
  <Button label="Top Left" @click="visibleTopLeft = true" />
  <Button label="Top Right" @click="visibleTopRight = true" />
  <Button label="Bottom Left" @click="visibleBottomLeft = true" />
  <Button label="Bottom Right" @click="visibleBottomRight = true" />

  <Dialog v-model:visible="visibleTop" header="Top" position="top" v-bind="args">
    <p>Dialog positioned at top</p>
  </Dialog>
  
  <Dialog v-model:visible="visibleBottom" header="Bottom" position="bottom" v-bind="args">
    <p>Dialog positioned at bottom</p>
  </Dialog>
  
  <Dialog v-model:visible="visibleLeft" header="Left" position="left" v-bind="args">
    <p>Dialog positioned at left</p>
  </Dialog>
  
  <Dialog v-model:visible="visibleRight" header="Right" position="right" v-bind="args">
    <p>Dialog positioned at right</p>
  </Dialog>
  
  <Dialog v-model:visible="visibleTopLeft" header="Top Left" position="topleft" v-bind="args">
    <p>Dialog positioned at top left</p>
  </Dialog>
  
  <Dialog v-model:visible="visibleTopRight" header="Top Right" position="topright" v-bind="args">
    <p>Dialog positioned at top right</p>
  </Dialog>
  
  <Dialog v-model:visible="visibleBottomLeft" header="Bottom Left" position="bottomleft" v-bind="args">
    <p>Dialog positioned at bottom left</p>
  </Dialog>
  
  <Dialog v-model:visible="visibleBottomRight" header="Bottom Right" position="bottomright" v-bind="args">
    <p>Dialog positioned at bottom right</p>
  </Dialog>
</div>
`,
});

