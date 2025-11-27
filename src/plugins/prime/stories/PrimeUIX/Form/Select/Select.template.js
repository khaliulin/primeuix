import Select from 'primevue/select';
import { ref } from 'vue';

export const Template = (args) => ({
  components: { Select },
  setup() {
    const value = ref(null);
    const options = ref([
      { label: 'Option 1', value: 1 },
      { label: 'Option 2', value: 2 },
      { label: 'Option 3', value: 3 },
      { label: 'Option 4', value: 4 },
      { label: 'Option 5', value: 5 },
    ]);

    return { args, value, options };
  },
  template: `
<div :style="{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '20px', alignItems: 'start' }">
  <div>
    <label :style="{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }">Default</label>
    <Select 
      v-model="value" 
      :options="options" 
      optionLabel="label"
      optionValue="value"
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }">Disabled</label>
    <Select 
      v-model="value" 
      :options="options" 
      optionLabel="label"
      optionValue="value"
      disabled 
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }">Invalid</label>
    <Select 
      v-model="value" 
      :options="options" 
      optionLabel="label"
      optionValue="value"
      :invalid="true"
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }">Size Small</label>
    <Select 
      v-model="value" 
      :options="options" 
      optionLabel="label"
      optionValue="value"
      size="small"
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }">Size Large</label>
    <Select 
      v-model="value" 
      :options="options" 
      optionLabel="label"
      optionValue="value"
      size="large"
      v-bind="args" 
    />
  </div>
</div>
`,
});

export const TemplateCheckmark = (args) => ({
  components: { Select },
  setup() {
    const value = ref(null);
    const options = ref([
      { label: 'Option 1', value: 1 },
      { label: 'Option 2', value: 2 },
      { label: 'Option 3', value: 3 },
      { label: 'Option 4', value: 4 },
      { label: 'Option 5', value: 5 },
    ]);

    return { args, value, options };
  },
  template: `
<div :style="{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', alignItems: 'start' }">
  <div>
    <label :style="{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }">With Checkmark</label>
    <Select 
      v-model="value" 
      :options="options" 
      optionLabel="label"
      optionValue="value"
      checkmark
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }">Checkmark Small</label>
    <Select 
      v-model="value" 
      :options="options" 
      optionLabel="label"
      optionValue="value"
      checkmark
      size="small"
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }">Checkmark Large</label>
    <Select 
      v-model="value" 
      :options="options" 
      optionLabel="label"
      optionValue="value"
      checkmark
      size="large"
      v-bind="args" 
    />
  </div>
</div>
`,
});

