import RadioButton from 'primevue/radiobutton';
import { ref } from 'vue';

export const Template = (args) => ({
  components: { RadioButton },
  setup() {
    const selected = ref('option1');
    return { args, selected };
  },
  template: `
<div :style="{ display: 'grid', gridTemplateColumns: 'repeat(4, max-content)', gap: '40px', alignItems: 'center' }">
  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Selected</label>
    <RadioButton 
      v-model="selected" 
      value="option1"
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Unselected</label>
    <RadioButton 
      v-model="selected" 
      value="option2"
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Disabled</label>
    <RadioButton 
      :modelValue="false"
      disabled 
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Invalid</label>
    <RadioButton 
      v-model="selected" 
      value="option3"
      :invalid="true"
      v-bind="args" 
    />
  </div>
</div>
`,
});

export const TemplateSizes = (args) => ({
  components: { RadioButton },
  setup() {
    const selected = ref('option1');
    return { args, selected };
  },
  template: `
<div :style="{ display: 'grid', gridTemplateColumns: 'repeat(3, max-content)', gap: '40px', alignItems: 'center' }">
  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Small</label>
    <RadioButton 
      v-model="selected" 
      value="option1"
      size="small"
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Default</label>
    <RadioButton 
      v-model="selected" 
      value="option2"
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Large</label>
    <RadioButton 
      v-model="selected" 
      value="option3"
      size="large"
      v-bind="args" 
    />
  </div>
</div>
`,
});

