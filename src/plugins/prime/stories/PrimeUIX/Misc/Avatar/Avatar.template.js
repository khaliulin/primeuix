import Avatar from 'primevue/avatar';
import AvatarGroup from 'primevue/avatargroup';

export const Template = (args) => ({
  components: { Avatar },
  setup() {
    return { args };
  },
  template: `
<div :style="{ display: 'grid', gridTemplateColumns: 'repeat(4, max-content)', gap: '30px', alignItems: 'center' }">
  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Label</label>
    <Avatar label="JS" v-bind="args" />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Icon</label>
    <Avatar icon="ti ti-user" v-bind="args" />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Image</label>
    <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png" v-bind="args" />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Circle</label>
    <Avatar label="JS" shape="circle" v-bind="args" />
  </div>
</div>
`,
});

export const TemplateSizes = (args) => ({
  components: { Avatar },
  setup() {
    return { args };
  },
  template: `
<div :style="{ display: 'grid', gridTemplateColumns: 'repeat(4, max-content)', gap: '30px', alignItems: 'center' }">
  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Normal</label>
    <Avatar label="JS" v-bind="args" />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Large</label>
    <Avatar label="JS" size="large" v-bind="args" />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">XLarge</label>
    <Avatar label="JS" size="xlarge" v-bind="args" />
  </div>

  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Custom</label>
    <Avatar label="JS" :style="{ width: '5rem', height: '5rem', fontSize: '2rem' }" v-bind="args" />
  </div>
</div>
`,
});

export const TemplateGroup = (args) => ({
  components: { Avatar, AvatarGroup },
  setup() {
    return { args };
  },
  template: `
<div :style="{ display: 'grid', gap: '30px' }">
  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Avatar Group</label>
    <AvatarGroup v-bind="args">
      <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png" />
      <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/asiyajavayant.png" />
      <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/onyamalimba.png" />
      <Avatar label="+2" />
    </AvatarGroup>
  </div>
</div>
`,
});

