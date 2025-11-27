import Textarea from 'primevue/textarea';
import { ref } from 'vue';

export const Template = (args) => ({
  components: { Textarea },
  setup() {
    const value = ref('');
    return { args, value };
  },
  template: `
<div :style="{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', alignItems: 'start' }">
  <div>
    <label :style="{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }">Default</label>
    <Textarea 
      v-model="value" 
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }">Disabled</label>
    <Textarea 
      v-model="value" 
      disabled 
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }">Readonly</label>
    <Textarea 
      v-model="value" 
      readonly
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }">Invalid</label>
    <Textarea 
      v-model="value" 
      :invalid="true"
      v-bind="args" 
    />
  </div>
</div>
`,
});

export const TemplateAutoResize = (args) => ({
  components: { Textarea },
  setup() {
    const value = ref('');
    return { args, value };
  },
  template: `
<div :style="{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', alignItems: 'start' }">
  <div>
    <label :style="{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }">Auto Resize</label>
    <Textarea 
      v-model="value" 
      autoResize
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }">Small</label>
    <Textarea 
      v-model="value" 
      size="small"
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }">Large</label>
    <Textarea 
      v-model="value" 
      size="large"
      v-bind="args" 
    />
  </div>
</div>
`,
});

