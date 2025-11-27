import Tree from 'primevue/tree';
import { ref } from 'vue';

export const Template = (args) => ({
  components: { Tree },
  setup() {
    const nodes = ref([
      {
        key: '0',
        label: 'Documents',
        icon: 'ti ti-folder',
        children: [
          {
            key: '0-0',
            label: 'Work',
            icon: 'ti ti-folder',
            children: [
              { key: '0-0-0', label: 'Expenses.doc', icon: 'ti ti-file-text' },
              { key: '0-0-1', label: 'Resume.doc', icon: 'ti ti-file-text' },
            ],
          },
          {
            key: '0-1',
            label: 'Home',
            icon: 'ti ti-folder',
            children: [
              { key: '0-1-0', label: 'Invoices.txt', icon: 'ti ti-file-text' },
            ],
          },
        ],
      },
      {
        key: '1',
        label: 'Pictures',
        icon: 'ti ti-folder',
        children: [
          { key: '1-0', label: 'barcelona.jpg', icon: 'ti ti-photo' },
          { key: '1-1', label: 'logo.jpg', icon: 'ti ti-photo' },
          { key: '1-2', label: 'primeui.png', icon: 'ti ti-photo' },
        ],
      },
      {
        key: '2',
        label: 'Movies',
        icon: 'ti ti-folder',
        children: [
          {
            key: '2-0',
            label: 'Al Pacino',
            icon: 'ti ti-folder',
            children: [
              { key: '2-0-0', label: 'Scarface.mp4', icon: 'ti ti-video' },
              { key: '2-0-1', label: 'Serpico.mp4', icon: 'ti ti-video' },
            ],
          },
          {
            key: '2-1',
            label: 'Robert De Niro',
            icon: 'ti ti-folder',
            children: [
              { key: '2-1-0', label: 'Goodfellas.mp4', icon: 'ti ti-video' },
              { key: '2-1-1', label: 'Untouchables.mp4', icon: 'ti ti-video' },
            ],
          },
        ],
      },
    ]);

    return { args, nodes };
  },
  template: `
<div :style="{ padding: '20px' }">
  <Tree :value="nodes" v-bind="args" />
</div>
`,
});

export const TemplateSelectable = (args) => ({
  components: { Tree },
  setup() {
    const nodes = ref([
      {
        key: '0',
        label: 'Documents',
        icon: 'ti ti-folder',
        children: [
          { key: '0-0', label: 'Work', icon: 'ti ti-folder' },
          { key: '0-1', label: 'Home', icon: 'ti ti-folder' },
        ],
      },
      {
        key: '1',
        label: 'Pictures',
        icon: 'ti ti-folder',
        children: [
          { key: '1-0', label: 'barcelona.jpg', icon: 'ti ti-photo' },
          { key: '1-1', label: 'logo.jpg', icon: 'ti ti-photo' },
        ],
      },
    ]);

    const selectedKey = ref(null);

    return { args, nodes, selectedKey };
  },
  template: `
<div :style="{ padding: '20px' }">
  <Tree :value="nodes" v-model:selectionKeys="selectedKey" selectionMode="single" v-bind="args" />
</div>
`,
});

