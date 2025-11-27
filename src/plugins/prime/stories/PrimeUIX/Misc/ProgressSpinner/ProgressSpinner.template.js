import ProgressSpinner from 'primevue/progressspinner';

export const Template = (args) => ({
  components: { ProgressSpinner },
  setup() {
    return { args };
  },
  template: `
<div :style="{ display: 'grid', gridTemplateColumns: 'repeat(3, max-content)', gap: '40px', alignItems: 'center', justifyItems: 'center' }">
  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500', textAlign: 'center' }">Small</label>
    <ProgressSpinner :style="{ width: '30px', height: '30px' }" v-bind="args" />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500', textAlign: 'center' }">Default</label>
    <ProgressSpinner v-bind="args" />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500', textAlign: 'center' }">Large</label>
    <ProgressSpinner :style="{ width: '80px', height: '80px' }" v-bind="args" />
  </div>
</div>
`,
});

export const TemplateCustom = (args) => ({
  components: { ProgressSpinner },
  setup() {
    return { args };
  },
  template: `
<div :style="{ display: 'grid', gridTemplateColumns: 'repeat(2, max-content)', gap: '40px', alignItems: 'center', justifyItems: 'center' }">
  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500', textAlign: 'center' }">Custom Stroke Width</label>
    <ProgressSpinner strokeWidth="8" v-bind="args" />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500', textAlign: 'center' }">Custom Animation Duration</label>
    <ProgressSpinner animationDuration="0.5s" v-bind="args" />
  </div>
</div>
`,
});

