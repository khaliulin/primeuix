import Breadcrumb from 'primevue/breadcrumb';
import { ref } from 'vue';

export const Template = (args) => ({
  components: { Breadcrumb },
  setup() {
    const home = ref({ icon: 'ti ti-home', url: '#' });
    const items = ref([
      { label: 'Category', url: '#' },
      { label: 'Subcategory', url: '#' },
      { label: 'Item' },
    ]);

    return { args, home, items };
  },
  template: `
<div :style="{ padding: '20px' }">
  <Breadcrumb :home="home" :model="items" v-bind="args" />
</div>
`,
});

export const TemplateLong = (args) => ({
  components: { Breadcrumb },
  setup() {
    const home = ref({ icon: 'ti ti-home', url: '#' });
    const items = ref([
      { label: 'Electronics', url: '#' },
      { label: 'Computers', url: '#' },
      { label: 'Laptops', url: '#' },
      { label: 'Gaming Laptops', url: '#' },
      { label: 'High Performance', url: '#' },
      { label: 'Product Name' },
    ]);

    return { args, home, items };
  },
  template: `
<div :style="{ padding: '20px' }">
  <Breadcrumb :home="home" :model="items" v-bind="args" />
</div>
`,
});

