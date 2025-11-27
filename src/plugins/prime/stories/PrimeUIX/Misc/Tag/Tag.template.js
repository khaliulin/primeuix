import Tag from 'primevue/tag';

export const Template = (args) => ({
  components: { Tag },
  setup() {
    return { args };
  },
  template: `
<div :style="{ display: 'grid', gridTemplateColumns: 'repeat(6, max-content)', gap: '20px', alignItems: 'center' }">
  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Primary</label>
    <Tag value="Primary" v-bind="args" />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Success</label>
    <Tag value="Success" severity="success" v-bind="args" />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Info</label>
    <Tag value="Info" severity="info" v-bind="args" />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Warn</label>
    <Tag value="Warning" severity="warn" v-bind="args" />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Danger</label>
    <Tag value="Danger" severity="danger" v-bind="args" />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Secondary</label>
    <Tag value="Secondary" severity="secondary" v-bind="args" />
  </div>
</div>
`,
});

export const TemplateWithIcon = (args) => ({
  components: { Tag },
  setup() {
    return { args };
  },
  template: `
<div :style="{ display: 'grid', gridTemplateColumns: 'repeat(3, max-content)', gap: '20px', alignItems: 'center' }">
  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Icon Left</label>
    <Tag value="Tag" icon="ti ti-check" v-bind="args" />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Icon Right</label>
    <Tag value="Tag" icon="ti ti-arrow-right" iconPos="right" v-bind="args" />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Rounded</label>
    <Tag value="Tag" icon="ti ti-star" rounded v-bind="args" />
  </div>
</div>
`,
});

