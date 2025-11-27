import Skeleton from 'primevue/skeleton';

export const Template = (args) => ({
  components: { Skeleton },
  setup() {
    return { args };
  },
  template: `
<div :style="{ display: 'grid', gap: '20px' }">
  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Rectangle (Default)</label>
    <Skeleton width="100%" height="4rem" v-bind="args" />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Circle</label>
    <Skeleton shape="circle" size="4rem" v-bind="args" />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Multiple Lines</label>
    <div :style="{ display: 'grid', gap: '10px' }">
      <Skeleton width="100%" height="2rem" v-bind="args" />
      <Skeleton width="100%" height="2rem" v-bind="args" />
      <Skeleton width="75%" height="2rem" v-bind="args" />
    </div>
  </div>
</div>
`,
});

export const TemplateCard = (args) => ({
  components: { Skeleton },
  setup() {
    return { args };
  },
  template: `
<div :style="{ border: '1px solid #e5e7eb', borderRadius: '8px', padding: '1.5rem', maxWidth: '400px' }">
  <div :style="{ display: 'flex', gap: '1rem', marginBottom: '1rem' }">
    <Skeleton shape="circle" size="4rem" v-bind="args" />
    <div :style="{ flex: 1, display: 'grid', gap: '0.5rem' }">
      <Skeleton width="60%" height="1.5rem" v-bind="args" />
      <Skeleton width="40%" height="1rem" v-bind="args" />
    </div>
  </div>
  <Skeleton width="100%" height="150px" v-bind="args" />
  <div :style="{ marginTop: '1rem', display: 'grid', gap: '0.5rem' }">
    <Skeleton width="100%" height="1rem" v-bind="args" />
    <Skeleton width="100%" height="1rem" v-bind="args" />
    <Skeleton width="75%" height="1rem" v-bind="args" />
  </div>
</div>
`,
});

