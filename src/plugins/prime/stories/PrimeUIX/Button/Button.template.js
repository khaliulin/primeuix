import Button from 'primevue/button';

export const Template = (args) => ({
  components: { Button },
  setup() {
    return { args };
  },
  template: `
<div :style="{ display: 'grid', gridTemplateColumns: 'repeat(6, max-content)', gap: '20px', alignItems: 'center', justifyItems: 'center' }">
  <span></span>
  <span><code>default</code></span>
  <span><code>rounded</code></span>
  <span><code>outlined</code></span>
  <span><code>text</code></span>
  <span><code>disabled</code></span>

  <span :style="{ justifySelf: 'flex-start' }"><code>size="large"</code></span>
  <Button size="large" v-bind="args" />
  <Button size="large" rounded v-bind="args" />
  <Button size="large" variant="outlined" v-bind="args" />
  <Button size="large" variant="text" v-bind="args" />
  <Button size="large" disabled v-bind="args" />

  <span></span>
  <Button v-bind="args" />
  <Button rounded v-bind="args" />
  <Button variant="outlined" v-bind="args" />
  <Button variant="text" v-bind="args" />
  <Button disabled v-bind="args" />

  <span :style="{ justifySelf: 'flex-start' }"><code>size="small"</code></span>
  <Button size="small" v-bind="args" />
  <Button size="small" rounded v-bind="args" />
  <Button size="small" variant="outlined" v-bind="args" />
  <Button size="small" variant="text" v-bind="args" />
  <Button size="small" disabled v-bind="args" />
</div>
`,
});

export const TemplateSeverity = (args) => ({
  components: { Button },
  setup() {
    return { args };
  },
  template: `
<div :style="{ display: 'grid', gridTemplateColumns: 'repeat(6, max-content)', gap: '20px', alignItems: 'center' }">
  <span></span>
  <span><code>default</code></span>
  <span><code>outlined</code></span>
  <span><code>text</code></span>
  <span><code>rounded</code></span>
  <span><code>disabled</code></span>

  <span><code>primary</code></span>
  <Button v-bind="args" />
  <Button variant="outlined" v-bind="args" />
  <Button variant="text" v-bind="args" />
  <Button rounded v-bind="args" />
  <Button disabled v-bind="args" />

  <span><code>secondary</code></span>
  <Button severity="secondary" v-bind="args" />
  <Button severity="secondary" variant="outlined" v-bind="args" />
  <Button severity="secondary" variant="text" v-bind="args" />
  <Button severity="secondary" rounded v-bind="args" />
  <Button severity="secondary" disabled v-bind="args" />

  <span><code>success</code></span>
  <Button severity="success" v-bind="args" />
  <Button severity="success" variant="outlined" v-bind="args" />
  <Button severity="success" variant="text" v-bind="args" />
  <Button severity="success" rounded v-bind="args" />
  <Button severity="success" disabled v-bind="args" />

  <span><code>info</code></span>
  <Button severity="info" v-bind="args" />
  <Button severity="info" variant="outlined" v-bind="args" />
  <Button severity="info" variant="text" v-bind="args" />
  <Button severity="info" rounded v-bind="args" />
  <Button severity="info" disabled v-bind="args" />

  <span><code>warn</code></span>
  <Button severity="warn" v-bind="args" />
  <Button severity="warn" variant="outlined" v-bind="args" />
  <Button severity="warn" variant="text" v-bind="args" />
  <Button severity="warn" rounded v-bind="args" />
  <Button severity="warn" disabled v-bind="args" />

  <span><code>danger</code></span>
  <Button severity="danger" v-bind="args" />
  <Button severity="danger" variant="outlined" v-bind="args" />
  <Button severity="danger" variant="text" v-bind="args" />
  <Button severity="danger" rounded v-bind="args" />
  <Button severity="danger" disabled v-bind="args" />
</div>
`,
});

export const TemplateLoading = (args) => ({
  components: { Button },
  setup() {
    return { args };
  },
  template: `
<div :style="{ display: 'grid', gridTemplateColumns: 'repeat(3, max-content)', gap: '30px', alignItems: 'center' }">
  <Button loading v-bind="args" />
  <Button loading variant="outlined" v-bind="args" />
  <Button loading variant="text" v-bind="args" />
</div>
`,
});

