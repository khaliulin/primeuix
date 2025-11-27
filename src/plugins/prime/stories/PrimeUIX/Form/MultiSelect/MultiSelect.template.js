import MultiSelect from 'primevue/multiselect';
import { ref } from 'vue';

export const Template = (args) => ({
  components: { MultiSelect },
  setup() {
    const selectedValues = ref([]);
    const options = ref([
      { label: 'Option 1', value: 1 },
      { label: 'Option 2', value: 2 },
      { label: 'Option 3', value: 3 },
      { label: 'Option 4', value: 4 },
      { label: 'Option 5', value: 5 },
    ]);

    return { args, selectedValues, options };
  },
  template: `
<div :style="{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', alignItems: 'start' }">
  <div>
    <label :style="{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }">Default</label>
    <MultiSelect 
      v-model="selectedValues" 
      :options="options" 
      optionLabel="label"
      optionValue="value"
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }">Disabled</label>
    <MultiSelect 
      v-model="selectedValues" 
      :options="options" 
      optionLabel="label"
      optionValue="value"
      disabled 
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }">Invalid</label>
    <MultiSelect 
      v-model="selectedValues" 
      :options="options" 
      optionLabel="label"
      optionValue="value"
      :invalid="true"
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }">With Selection</label>
    <MultiSelect 
      :modelValue="[1, 2]" 
      :options="options" 
      optionLabel="label"
      optionValue="value"
      v-bind="args" 
    />
  </div>
</div>
`,
});

export const TemplateSizes = (args) => ({
  components: { MultiSelect },
  setup() {
    const selectedValues = ref([1, 2]);
    const options = ref([
      { label: 'Option 1', value: 1 },
      { label: 'Option 2', value: 2 },
      { label: 'Option 3', value: 3 },
      { label: 'Option 4', value: 4 },
      { label: 'Option 5', value: 5 },
    ]);

    return { args, selectedValues, options };
  },
  template: `
<div :style="{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', alignItems: 'start' }">
  <div>
    <label :style="{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }">Small</label>
    <MultiSelect 
      v-model="selectedValues" 
      :options="options" 
      optionLabel="label"
      optionValue="value"
      size="small"
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }">Default</label>
    <MultiSelect 
      v-model="selectedValues" 
      :options="options" 
      optionLabel="label"
      optionValue="value"
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }">Large</label>
    <MultiSelect 
      v-model="selectedValues" 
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

