import DataTable from 'primevue/datatable';
import Column from 'primevue/column';
import { ref } from 'vue';

export const Template = (args) => ({
  components: { DataTable, Column },
  setup() {
    const products = ref([
      { id: '1', code: 'P001', name: 'Product 1', category: 'Electronics', quantity: 24, price: 65 },
      { id: '2', code: 'P002', name: 'Product 2', category: 'Clothing', quantity: 61, price: 72 },
      { id: '3', code: 'P003', name: 'Product 3', category: 'Accessories', quantity: 2, price: 79 },
      { id: '4', code: 'P004', name: 'Product 4', category: 'Fitness', quantity: 25, price: 29 },
      { id: '5', code: 'P005', name: 'Product 5', category: 'Electronics', quantity: 10, price: 15 },
    ]);

    return { args, products };
  },
  template: `
<div :style="{ padding: '20px' }">
  <DataTable :value="products" v-bind="args">
    <Column field="code" header="Code"></Column>
    <Column field="name" header="Name"></Column>
    <Column field="category" header="Category"></Column>
    <Column field="quantity" header="Quantity"></Column>
    <Column field="price" header="Price"></Column>
  </DataTable>
</div>
`,
});

export const TemplateSelectable = (args) => ({
  components: { DataTable, Column },
  setup() {
    const products = ref([
      { id: '1', code: 'P001', name: 'Product 1', category: 'Electronics', quantity: 24, price: 65 },
      { id: '2', code: 'P002', name: 'Product 2', category: 'Clothing', quantity: 61, price: 72 },
      { id: '3', code: 'P003', name: 'Product 3', category: 'Accessories', quantity: 2, price: 79 },
    ]);
    const selectedProducts = ref([]);

    return { args, products, selectedProducts };
  },
  template: `
<div :style="{ padding: '20px' }">
  <DataTable :value="products" v-model:selection="selectedProducts" selectionMode="multiple" dataKey="id" v-bind="args">
    <Column selectionMode="multiple" headerStyle="width: 3rem"></Column>
    <Column field="code" header="Code"></Column>
    <Column field="name" header="Name"></Column>
    <Column field="category" header="Category"></Column>
    <Column field="quantity" header="Quantity"></Column>
    <Column field="price" header="Price"></Column>
  </DataTable>
</div>
`,
});

export const TemplatePaginator = (args) => ({
  components: { DataTable, Column },
  setup() {
    const products = ref([
      { id: '1', code: 'P001', name: 'Product 1', category: 'Electronics', quantity: 24, price: 65 },
      { id: '2', code: 'P002', name: 'Product 2', category: 'Clothing', quantity: 61, price: 72 },
      { id: '3', code: 'P003', name: 'Product 3', category: 'Accessories', quantity: 2, price: 79 },
      { id: '4', code: 'P004', name: 'Product 4', category: 'Fitness', quantity: 25, price: 29 },
      { id: '5', code: 'P005', name: 'Product 5', category: 'Electronics', quantity: 10, price: 15 },
      { id: '6', code: 'P006', name: 'Product 6', category: 'Clothing', quantity: 34, price: 45 },
      { id: '7', code: 'P007', name: 'Product 7', category: 'Accessories', quantity: 18, price: 99 },
      { id: '8', code: 'P008', name: 'Product 8', category: 'Fitness', quantity: 47, price: 120 },
    ]);

    return { args, products };
  },
  template: `
<div :style="{ padding: '20px' }">
  <DataTable :value="products" paginator :rows="5" v-bind="args">
    <Column field="code" header="Code"></Column>
    <Column field="name" header="Name"></Column>
    <Column field="category" header="Category"></Column>
    <Column field="quantity" header="Quantity"></Column>
    <Column field="price" header="Price"></Column>
  </DataTable>
</div>
`,
});

