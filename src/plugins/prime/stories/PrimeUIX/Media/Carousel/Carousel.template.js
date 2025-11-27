import Carousel from 'primevue/carousel';
import { ref } from 'vue';

export const Template = (args) => ({
  components: { Carousel },
  setup() {
    const products = ref([
      {
        id: '1',
        name: 'Product 1',
        image: 'https://primefaces.org/cdn/primevue/images/product/bamboo-watch.jpg',
        price: 65,
      },
      {
        id: '2',
        name: 'Product 2',
        image: 'https://primefaces.org/cdn/primevue/images/product/black-watch.jpg',
        price: 72,
      },
      {
        id: '3',
        name: 'Product 3',
        image: 'https://primefaces.org/cdn/primevue/images/product/blue-band.jpg',
        price: 79,
      },
      {
        id: '4',
        name: 'Product 4',
        image: 'https://primefaces.org/cdn/primevue/images/product/blue-t-shirt.jpg',
        price: 29,
      },
      {
        id: '5',
        name: 'Product 5',
        image: 'https://primefaces.org/cdn/primevue/images/product/bracelet.jpg',
        price: 15,
      },
    ]);

    return { args, products };
  },
  template: `
<div :style="{ padding: '20px' }">
  <Carousel :value="products" :numVisible="3" :numScroll="1" v-bind="args">
    <template #item="{ data }">
      <div :style="{ 
        border: '1px solid #e5e7eb', 
        borderRadius: '8px', 
        padding: '1rem', 
        margin: '0.5rem',
        textAlign: 'center'
      }">
        <img 
          :src="data.image" 
          :alt="data.name" 
          :style="{ width: '100%', borderRadius: '8px', marginBottom: '1rem' }" 
        />
        <h4 :style="{ margin: '0 0 0.5rem 0' }">{{ data.name }}</h4>
        <p :style="{ fontSize: '1.25rem', fontWeight: 'bold', margin: 0 }">
          ${{ data.price }}
        </p>
      </div>
    </template>
  </Carousel>
</div>
`,
});

export const TemplateVertical = (args) => ({
  components: { Carousel },
  setup() {
    const products = ref([
      {
        id: '1',
        name: 'Product 1',
        image: 'https://primefaces.org/cdn/primevue/images/product/bamboo-watch.jpg',
        price: 65,
      },
      {
        id: '2',
        name: 'Product 2',
        image: 'https://primefaces.org/cdn/primevue/images/product/black-watch.jpg',
        price: 72,
      },
      {
        id: '3',
        name: 'Product 3',
        image: 'https://primefaces.org/cdn/primevue/images/product/blue-band.jpg',
        price: 79,
      },
    ]);

    return { args, products };
  },
  template: `
<div :style="{ padding: '20px', maxWidth: '400px' }">
  <Carousel :value="products" :numVisible="1" :numScroll="1" orientation="vertical" verticalViewPortHeight="400px" v-bind="args">
    <template #item="{ data }">
      <div :style="{ 
        border: '1px solid #e5e7eb', 
        borderRadius: '8px', 
        padding: '1rem', 
        margin: '0.5rem',
        textAlign: 'center'
      }">
        <img 
          :src="data.image" 
          :alt="data.name" 
          :style="{ width: '100%', borderRadius: '8px', marginBottom: '1rem' }" 
        />
        <h4 :style="{ margin: '0 0 0.5rem 0' }">{{ data.name }}</h4>
        <p :style="{ fontSize: '1.25rem', fontWeight: 'bold', margin: 0 }">
          ${{ data.price }}
        </p>
      </div>
    </template>
  </Carousel>
</div>
`,
});

