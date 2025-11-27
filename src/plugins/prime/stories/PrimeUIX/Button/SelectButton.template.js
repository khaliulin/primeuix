import SelectButton from 'primevue/selectbutton';
import { ref } from 'vue';

export const Template = (args) => ({
  components: { SelectButton },
  setup() {
    const value = ref('option1');
    const options = ref([
      { label: 'Option 1', value: 'option1' },
      { label: 'Option 2', value: 'option2' },
      { label: 'Option 3', value: 'option3' },
    ]);
    return { args, value, options };
  },
  template: `
<div :style="{ display: 'grid', gridTemplateColumns: '1fr', gap: '30px', alignItems: 'start' }">
  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Default</label>
    <SelectButton 
      v-model="value" 
      :options="options" 
      optionLabel="label"
      optionValue="value"
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Disabled</label>
    <SelectButton 
      v-model="value" 
      :options="options" 
      optionLabel="label"
      optionValue="value"
      disabled
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Invalid</label>
    <SelectButton 
      v-model="value" 
      :options="options" 
      optionLabel="label"
      optionValue="value"
      :invalid="true"
      v-bind="args" 
    />
  </div>
</div>
`,
});

export const TemplateMultiple = (args) => ({
  components: { SelectButton },
  setup() {
    const value = ref(['option1', 'option3']);
    const options = ref([
      { label: 'Option 1', value: 'option1' },
      { label: 'Option 2', value: 'option2' },
      { label: 'Option 3', value: 'option3' },
      { label: 'Option 4', value: 'option4' },
    ]);
    return { args, value, options };
  },
  template: `
<div :style="{ display: 'grid', gridTemplateColumns: '1fr', gap: '30px', alignItems: 'start' }">
  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Multiple Selection</label>
    <SelectButton 
      v-model="value" 
      :options="options" 
      optionLabel="label"
      optionValue="value"
      multiple
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Multiple Disabled</label>
    <SelectButton 
      v-model="value" 
      :options="options" 
      optionLabel="label"
      optionValue="value"
      multiple
      disabled
      v-bind="args" 
    />
  </div>
</div>
`,
});

