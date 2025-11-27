import ToggleButton from 'primevue/togglebutton';
import { ref } from 'vue';

export const Template = (args) => ({
  components: { ToggleButton },
  setup() {
    const checked = ref(false);
    return { args, checked };
  },
  template: `
<div :style="{ display: 'grid', gridTemplateColumns: 'repeat(4, max-content)', gap: '30px', alignItems: 'center' }">
  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Off</label>
    <ToggleButton 
      v-model="checked" 
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">On</label>
    <ToggleButton 
      :modelValue="true" 
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Disabled Off</label>
    <ToggleButton 
      :modelValue="false" 
      disabled 
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Disabled On</label>
    <ToggleButton 
      :modelValue="true" 
      disabled 
      v-bind="args" 
    />
  </div>
</div>
`,
});

export const TemplateSizes = (args) => ({
  components: { ToggleButton },
  setup() {
    const checked = ref(true);
    return { args, checked };
  },
  template: `
<div :style="{ display: 'grid', gridTemplateColumns: 'repeat(3, max-content)', gap: '30px', alignItems: 'center' }">
  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Small</label>
    <ToggleButton 
      v-model="checked" 
      size="small"
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Default</label>
    <ToggleButton 
      v-model="checked" 
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Large</label>
    <ToggleButton 
      v-model="checked" 
      size="large"
      v-bind="args" 
    />
  </div>
</div>
`,
});

