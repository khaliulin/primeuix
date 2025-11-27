import Chip from 'primevue/chip';

export const Template = (args) => ({
  components: { Chip },
  setup() {
    return { args };
  },
  template: `
<div :style="{ display: 'grid', gridTemplateColumns: 'repeat(3, max-content)', gap: '20px', alignItems: 'center' }">
  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Text Only</label>
    <Chip label="Chip" v-bind="args" />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">With Icon</label>
    <Chip label="Chip" icon="ti ti-check" v-bind="args" />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Removable</label>
    <Chip label="Chip" removable v-bind="args" />
  </div>
</div>
`,
});

export const TemplateImage = (args) => ({
  components: { Chip },
  setup() {
    return { args };
  },
  template: `
<div :style="{ display: 'grid', gridTemplateColumns: 'repeat(2, max-content)', gap: '20px', alignItems: 'center' }">
  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">With Image</label>
    <Chip 
      label="John Doe" 
      image="https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png" 
      v-bind="args" 
    />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Image + Removable</label>
    <Chip 
      label="Jane Smith" 
      image="https://primefaces.org/cdn/primevue/images/avatar/asiyajavayant.png" 
      removable
      v-bind="args" 
    />
  </div>
</div>
`,
});

