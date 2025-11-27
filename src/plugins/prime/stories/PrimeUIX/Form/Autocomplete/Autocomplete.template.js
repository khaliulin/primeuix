import AutoComplete from 'primevue/autocomplete';
import { ref } from 'vue';

export const Template = (args) => ({
  components: { AutoComplete },
  setup() {
    const value = ref('');
    const items = ref([
      'Option 1',
      'Option 2',
      'Option 3',
      'Option 4',
      'Option 5',
    ]);
    const filteredItems = ref([]);

    const search = (event) => {
      if (!event.query.trim().length) {
        filteredItems.value = [...items.value];
      } else {
        filteredItems.value = items.value.filter((item) =>
          item.toLowerCase().startsWith(event.query.toLowerCase())
        );
      }
    };

    return { args, value, filteredItems, search };
  },
  template: `
<div :style="{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '20px', alignItems: 'start' }">
  <div>
    <label :style="{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }">Default</label>
    <AutoComplete 
      v-model="value" 
      :suggestions="filteredItems" 
      @complete="search" 
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }">Disabled</label>
    <AutoComplete 
      v-model="value" 
      :suggestions="filteredItems" 
      @complete="search" 
      disabled 
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }">Invalid</label>
    <AutoComplete 
      v-model="value" 
      :suggestions="filteredItems" 
      @complete="search" 
      :invalid="true"
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }">Size Small</label>
    <AutoComplete 
      v-model="value" 
      :suggestions="filteredItems" 
      @complete="search" 
      size="small"
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }">Size Large</label>
    <AutoComplete 
      v-model="value" 
      :suggestions="filteredItems" 
      @complete="search" 
      size="large"
      v-bind="args" 
    />
  </div>
</div>
`,
});

export const TemplateMultiple = (args) => ({
  components: { AutoComplete },
  setup() {
    const value = ref([]);
    const items = ref([
      'Option 1',
      'Option 2',
      'Option 3',
      'Option 4',
      'Option 5',
    ]);
    const filteredItems = ref([]);

    const search = (event) => {
      if (!event.query.trim().length) {
        filteredItems.value = [...items.value];
      } else {
        filteredItems.value = items.value.filter((item) =>
          item.toLowerCase().startsWith(event.query.toLowerCase())
        );
      }
    };

    return { args, value, filteredItems, search };
  },
  template: `
<div :style="{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', alignItems: 'start' }">
  <div>
    <label :style="{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }">Multiple Default</label>
    <AutoComplete 
      v-model="value" 
      :suggestions="filteredItems" 
      @complete="search" 
      multiple
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }">Multiple Size Small</label>
    <AutoComplete 
      v-model="value" 
      :suggestions="filteredItems" 
      @complete="search" 
      multiple
      size="small"
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }">Multiple Size Large</label>
    <AutoComplete 
      v-model="value" 
      :suggestions="filteredItems" 
      @complete="search" 
      multiple
      size="large"
      v-bind="args" 
    />
  </div>
</div>
`,
});

