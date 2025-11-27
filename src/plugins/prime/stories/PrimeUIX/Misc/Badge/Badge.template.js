import Badge from 'primevue/badge';
import Button from 'primevue/button';

export const Template = (args) => ({
  components: { Badge },
  setup() {
    return { args };
  },
  template: `
<div :style="{ display: 'grid', gridTemplateColumns: 'repeat(6, max-content)', gap: '30px', alignItems: 'center' }">
  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Primary</label>
    <Badge value="2" v-bind="args" />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Success</label>
    <Badge value="8" severity="success" v-bind="args" />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Info</label>
    <Badge value="4" severity="info" v-bind="args" />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Warn</label>
    <Badge value="12" severity="warn" v-bind="args" />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Danger</label>
    <Badge value="3" severity="danger" v-bind="args" />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Secondary</label>
    <Badge value="5" severity="secondary" v-bind="args" />
  </div>
</div>
`,
});

export const TemplateSizes = (args) => ({
  components: { Badge },
  setup() {
    return { args };
  },
  template: `
<div :style="{ display: 'grid', gridTemplateColumns: 'repeat(3, max-content)', gap: '30px', alignItems: 'center' }">
  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Small</label>
    <Badge value="2" size="small" v-bind="args" />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Normal</label>
    <Badge value="2" v-bind="args" />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Large</label>
    <Badge value="2" size="large" v-bind="args" />
  </div>
</div>
`,
});

export const TemplateOverlay = (args) => ({
  components: { Badge, Button },
  setup() {
    return { args };
  },
  template: `
<div :style="{ display: 'grid', gridTemplateColumns: 'repeat(3, max-content)', gap: '40px', alignItems: 'center' }">
  <div :style="{ position: 'relative', display: 'inline-flex' }">
    <Button icon="ti ti-bell" />
    <Badge value="2" severity="danger" :style="{ position: 'absolute', top: '-8px', right: '-8px' }" v-bind="args" />
  </div>

  <div :style="{ position: 'relative', display: 'inline-flex' }">
    <Button icon="ti ti-mail" />
    <Badge value="5" severity="info" :style="{ position: 'absolute', top: '-8px', right: '-8px' }" v-bind="args" />
  </div>

  <div :style="{ position: 'relative', display: 'inline-flex' }">
    <Button icon="ti ti-shopping-cart" />
    <Badge value="3" severity="success" :style="{ position: 'absolute', top: '-8px', right: '-8px' }" v-bind="args" />
  </div>
</div>
`,
});

