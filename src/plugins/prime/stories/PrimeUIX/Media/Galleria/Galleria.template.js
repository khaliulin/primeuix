import Galleria from 'primevue/galleria';
import { ref } from 'vue';

export const Template = (args) => ({
  components: { Galleria },
  setup() {
    const images = ref([
      {
        itemImageSrc: 'https://primefaces.org/cdn/primevue/images/galleria/galleria1.jpg',
        thumbnailImageSrc: 'https://primefaces.org/cdn/primevue/images/galleria/galleria1s.jpg',
        alt: 'Description for Image 1',
        title: 'Title 1'
      },
      {
        itemImageSrc: 'https://primefaces.org/cdn/primevue/images/galleria/galleria2.jpg',
        thumbnailImageSrc: 'https://primefaces.org/cdn/primevue/images/galleria/galleria2s.jpg',
        alt: 'Description for Image 2',
        title: 'Title 2'
      },
      {
        itemImageSrc: 'https://primefaces.org/cdn/primevue/images/galleria/galleria3.jpg',
        thumbnailImageSrc: 'https://primefaces.org/cdn/primevue/images/galleria/galleria3s.jpg',
        alt: 'Description for Image 3',
        title: 'Title 3'
      },
      {
        itemImageSrc: 'https://primefaces.org/cdn/primevue/images/galleria/galleria4.jpg',
        thumbnailImageSrc: 'https://primefaces.org/cdn/primevue/images/galleria/galleria4s.jpg',
        alt: 'Description for Image 4',
        title: 'Title 4'
      },
      {
        itemImageSrc: 'https://primefaces.org/cdn/primevue/images/galleria/galleria5.jpg',
        thumbnailImageSrc: 'https://primefaces.org/cdn/primevue/images/galleria/galleria5s.jpg',
        alt: 'Description for Image 5',
        title: 'Title 5'
      },
    ]);

    return { args, images };
  },
  template: `
<div :style="{ padding: '20px' }">
  <Galleria 
    :value="images" 
    :numVisible="5"
    :responsiveOptions="[
      { breakpoint: '1024px', numVisible: 5 },
      { breakpoint: '768px', numVisible: 3 },
      { breakpoint: '560px', numVisible: 1 }
    ]"
    containerStyle="max-width: 800px"
    v-bind="args"
  >
    <template #item="{ item }">
      <img :src="item.itemImageSrc" :alt="item.alt" style="width: 100%; display: block;" />
    </template>
    <template #thumbnail="{ item }">
      <img :src="item.thumbnailImageSrc" :alt="item.alt" style="display: block;" />
    </template>
  </Galleria>
</div>
`,
});

export const TemplateIndicators = (args) => ({
  components: { Galleria },
  setup() {
    const images = ref([
      {
        itemImageSrc: 'https://primefaces.org/cdn/primevue/images/galleria/galleria1.jpg',
        alt: 'Description for Image 1',
      },
      {
        itemImageSrc: 'https://primefaces.org/cdn/primevue/images/galleria/galleria2.jpg',
        alt: 'Description for Image 2',
      },
      {
        itemImageSrc: 'https://primefaces.org/cdn/primevue/images/galleria/galleria3.jpg',
        alt: 'Description for Image 3',
      },
    ]);

    return { args, images };
  },
  template: `
<div :style="{ padding: '20px' }">
  <Galleria 
    :value="images" 
    :showThumbnails="false"
    :showIndicators="true"
    containerStyle="max-width: 600px"
    v-bind="args"
  >
    <template #item="{ item }">
      <img :src="item.itemImageSrc" :alt="item.alt" style="width: 100%; display: block;" />
    </template>
  </Galleria>
</div>
`,
});

