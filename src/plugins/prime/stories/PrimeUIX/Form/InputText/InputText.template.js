import InputText from 'primevue/inputtext';
import { ref } from 'vue';

export const Template = (args) => ({
  components: { InputText },
  setup() {
    const value = ref('');
    return { args, value };
  },
  template: `
<div :style="{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '20px', alignItems: 'start' }">
  <div>
    <label :style="{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }">Default</label>
    <InputText 
      v-model="value" 
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }">Disabled</label>
    <InputText 
      v-model="value" 
      disabled 
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }">Readonly</label>
    <InputText 
      v-model="value" 
      readonly
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }">Invalid</label>
    <InputText 
      v-model="value" 
      :invalid="true"
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }">With Value</label>
    <InputText 
      modelValue="Sample Text" 
      v-bind="args" 
    />
  </div>
</div>
`,
});

export const TemplateSizes = (args) => ({
  components: { InputText },
  setup() {
    const value = ref('');
    return { args, value };
  },
  template: `
<div :style="{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', alignItems: 'start' }">
  <div>
    <label :style="{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }">Small</label>
    <InputText 
      v-model="value" 
      size="small"
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }">Default</label>
    <InputText 
      v-model="value" 
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }">Large</label>
    <InputText 
      v-model="value" 
      size="large"
      v-bind="args" 
    />
  </div>
</div>
`,
});

