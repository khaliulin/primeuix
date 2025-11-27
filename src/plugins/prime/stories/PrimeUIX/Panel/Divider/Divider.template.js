import Divider from 'primevue/divider';

export const Template = (args) => ({
  components: { Divider },
  setup() {
    return { args };
  },
  template: `
<div :style="{ padding: '20px' }">
  <div>
    <p>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
    </p>
    <Divider v-bind="args" />
    <p>
      Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.
    </p>
    <Divider v-bind="args" />
    <p>
      At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti.
    </p>
  </div>
</div>
`,
});

export const TemplateWithContent = (args) => ({
  components: { Divider },
  setup() {
    return { args };
  },
  template: `
<div :style="{ padding: '20px' }">
  <div>
    <p>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
    </p>
    <Divider align="left" v-bind="args">
      <span :style="{ fontWeight: 500 }">Left</span>
    </Divider>
    <p>
      Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.
    </p>
    <Divider align="center" v-bind="args">
      <span :style="{ fontWeight: 500 }">Center</span>
    </Divider>
    <p>
      At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti.
    </p>
    <Divider align="right" v-bind="args">
      <span :style="{ fontWeight: 500 }">Right</span>
    </Divider>
    <p>
      Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae.
    </p>
  </div>
</div>
`,
});

export const TemplateVertical = (args) => ({
  components: { Divider },
  setup() {
    return { args };
  },
  template: `
<div :style="{ padding: '20px', display: 'flex', alignItems: 'center', gap: '20px' }">
  <span>Item 1</span>
  <Divider layout="vertical" v-bind="args" />
  <span>Item 2</span>
  <Divider layout="vertical" v-bind="args" />
  <span>Item 3</span>
  <Divider layout="vertical" v-bind="args" />
  <span>Item 4</span>
</div>
`,
});

