import DatePicker from 'primevue/datepicker';
import { ref } from 'vue';

export const Template = (args) => ({
  components: { DatePicker },
  setup() {
    const date = ref(null);
    return { args, date };
  },
  template: `
<div :style="{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', alignItems: 'start' }">
  <div>
    <label :style="{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }">Default</label>
    <DatePicker 
      v-model="date" 
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }">Disabled</label>
    <DatePicker 
      v-model="date" 
      disabled 
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }">Invalid</label>
    <DatePicker 
      v-model="date" 
      :invalid="true"
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }">With Value</label>
    <DatePicker 
      :modelValue="new Date()" 
      v-bind="args" 
    />
  </div>
</div>
`,
});

export const TemplateFormats = (args) => ({
  components: { DatePicker },
  setup() {
    const date = ref(new Date());
    const dateRange = ref([new Date(), new Date(Date.now() + 86400000)]);
    return { args, date, dateRange };
  },
  template: `
<div :style="{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', alignItems: 'start' }">
  <div>
    <label :style="{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }">Date Only</label>
    <DatePicker 
      v-model="date" 
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }">Date & Time</label>
    <DatePicker 
      v-model="date" 
      showTime
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }">Date Range</label>
    <DatePicker 
      v-model="dateRange" 
      selectionMode="range"
      v-bind="args" 
    />
  </div>
</div>
`,
});

