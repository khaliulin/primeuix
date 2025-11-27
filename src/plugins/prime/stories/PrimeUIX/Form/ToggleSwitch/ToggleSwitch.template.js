import ToggleSwitch from 'primevue/toggleswitch';
import { ref } from 'vue';

export const Template = (args) => ({
  components: { ToggleSwitch },
  setup() {
    const checked = ref(false);
    return { args, checked };
  },
  template: `
<div :style="{ display: 'grid', gridTemplateColumns: 'repeat(4, max-content)', gap: '40px', alignItems: 'center' }">
  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Off</label>
    <ToggleSwitch 
      v-model="checked" 
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">On</label>
    <ToggleSwitch 
      :modelValue="true" 
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Disabled Off</label>
    <ToggleSwitch 
      :modelValue="false" 
      disabled 
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Disabled On</label>
    <ToggleSwitch 
      :modelValue="true" 
      disabled 
      v-bind="args" 
    />
  </div>
</div>
`,
});

export const TemplateInvalid = (args) => ({
  components: { ToggleSwitch },
  setup() {
    const checked = ref(false);
    return { args, checked };
  },
  template: `
<div :style="{ display: 'grid', gridTemplateColumns: 'repeat(2, max-content)', gap: '40px', alignItems: 'center' }">
  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Invalid Off</label>
    <ToggleSwitch 
      v-model="checked" 
      :invalid="true"
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Invalid On</label>
    <ToggleSwitch 
      :modelValue="true" 
      :invalid="true"
      v-bind="args" 
    />
  </div>
</div>
`,
});

