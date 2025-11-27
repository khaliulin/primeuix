import Message from 'primevue/message';
import Button from 'primevue/button';

export const Template = (args) => ({
  components: { Message },
  setup() {
    return { args };
  },
  template: `
<div :style="{ display: 'grid', gap: '20px' }">
  <Message severity="success" v-bind="args">Success Message</Message>
  <Message severity="info" v-bind="args">Info Message</Message>
  <Message severity="warn" v-bind="args">Warning Message</Message>
  <Message severity="error" v-bind="args">Error Message</Message>
</div>
`,
});

export const TemplateVariants = (args) => ({
  components: { Message },
  setup() {
    return { args };
  },
  template: `
<div :style="{ display: 'grid', gap: '20px' }">
  <div>
    <h4>Default (Filled)</h4>
    <Message severity="success">Success Message</Message>
  </div>
  
  <div>
    <h4>Outlined</h4>
    <Message severity="success" variant="outlined">Success Message</Message>
  </div>
  
  <div>
    <h4>Simple</h4>
    <Message severity="success" variant="simple">Success Message</Message>
  </div>
</div>
`,
});

export const TemplateClosable = (args) => ({
  components: { Message, Button },
  setup() {
    return { args };
  },
  template: `
<div :style="{ display: 'grid', gap: '20px' }">
  <Message severity="success" closable v-bind="args">
    This message can be closed
  </Message>
  <Message severity="info" closable v-bind="args">
    Click the X to close this message
  </Message>
</div>
`,
});

