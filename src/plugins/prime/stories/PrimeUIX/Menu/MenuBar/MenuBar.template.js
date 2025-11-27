import Menubar from 'primevue/menubar';
import { ref } from 'vue';

export const Template = (args) => ({
  components: { Menubar },
  setup() {
    const items = ref([
      {
        label: 'File',
        icon: 'ti ti-file',
        items: [
          { label: 'New', icon: 'ti ti-plus' },
          { label: 'Open', icon: 'ti ti-folder-open' },
          { separator: true },
          { label: 'Quit', icon: 'ti ti-x' },
        ],
      },
      {
        label: 'Edit',
        icon: 'ti ti-edit',
        items: [
          { label: 'Undo', icon: 'ti ti-arrow-back' },
          { label: 'Redo', icon: 'ti ti-arrow-forward' },
        ],
      },
      {
        label: 'View',
        icon: 'ti ti-eye',
        items: [
          { label: 'Zoom In', icon: 'ti ti-zoom-in' },
          { label: 'Zoom Out', icon: 'ti ti-zoom-out' },
          { separator: true },
          { label: 'Full Screen', icon: 'ti ti-arrows-maximize' },
        ],
      },
      {
        label: 'Help',
        icon: 'ti ti-help',
        items: [
          { label: 'Documentation', icon: 'ti ti-book' },
          { label: 'About', icon: 'ti ti-info-circle' },
        ],
      },
    ]);

    return { args, items };
  },
  template: `
<div>
  <Menubar :model="items" v-bind="args" />
</div>
`,
});

