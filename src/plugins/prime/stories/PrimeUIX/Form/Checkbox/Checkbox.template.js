import Checkbox from 'primevue/checkbox';
import { ref } from 'vue';

export const Template = (args) => ({
  components: { Checkbox },
  setup() {
    const checked = ref(false);
    return { args, checked };
  },
  template: `
<div :style="{ display: 'grid', gridTemplateColumns: 'repeat(5, max-content)', gap: '30px', alignItems: 'center' }">
  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Default</label>
    <Checkbox 
      v-model="checked" 
      :binary="true"
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Checked</label>
    <Checkbox 
      :modelValue="true" 
      :binary="true"
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Disabled</label>
    <Checkbox 
      v-model="checked" 
      :binary="true"
      disabled 
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Checked Disabled</label>
    <Checkbox 
      :modelValue="true" 
      :binary="true"
      disabled 
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Invalid</label>
    <Checkbox 
      v-model="checked" 
      :binary="true"
      :invalid="true"
      v-bind="args" 
    />
  </div>
</div>
`,
});

export const TemplateSizes = (args) => ({
  components: { Checkbox },
  setup() {
    const checked = ref(true);
    return { args, checked };
  },
  template: `
<div :style="{ display: 'grid', gridTemplateColumns: 'repeat(3, max-content)', gap: '40px', alignItems: 'center' }">
  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Small</label>
    <Checkbox 
      v-model="checked" 
      :binary="true"
      size="small"
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Default</label>
    <Checkbox 
      v-model="checked" 
      :binary="true"
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Large</label>
    <Checkbox 
      v-model="checked" 
      :binary="true"
      size="large"
      v-bind="args" 
    />
  </div>
</div>
`,
});

