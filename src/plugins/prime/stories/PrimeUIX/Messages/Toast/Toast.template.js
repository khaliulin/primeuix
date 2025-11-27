import Toast from 'primevue/toast';
import Button from 'primevue/button';
import { useToast } from 'primevue/usetoast';

export const Template = (args) => ({
  components: { Toast, Button },
  setup() {
    const toast = useToast();

    const showSuccess = () => {
      toast.add({ severity: 'success', summary: 'Success', detail: 'Message sent successfully', life: 3000 });
    };

    const showInfo = () => {
      toast.add({ severity: 'info', summary: 'Info', detail: 'This is an info message', life: 3000 });
    };

    const showWarn = () => {
      toast.add({ severity: 'warn', summary: 'Warning', detail: 'This is a warning message', life: 3000 });
    };

    const showError = () => {
      toast.add({ severity: 'error', summary: 'Error', detail: 'Something went wrong', life: 3000 });
    };

    return { args, showSuccess, showInfo, showWarn, showError };
  },
  template: `
<div>
  <Toast v-bind="args" />
  <div :style="{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '15px' }">
    <Button label="Success" severity="success" @click="showSuccess" />
    <Button label="Info" severity="info" @click="showInfo" />
    <Button label="Warning" severity="warn" @click="showWarn" />
    <Button label="Error" severity="danger" @click="showError" />
  </div>
</div>
`,
});

export const TemplatePositions = (args) => ({
  components: { Toast, Button },
  setup() {
    const toast = useToast();

    const showTopLeft = () => {
      toast.add({ severity: 'info', summary: 'Top Left', detail: 'Message in top left', life: 3000, group: 'tl' });
    };

    const showTopCenter = () => {
      toast.add({ severity: 'info', summary: 'Top Center', detail: 'Message in top center', life: 3000, group: 'tc' });
    };

    const showTopRight = () => {
      toast.add({ severity: 'info', summary: 'Top Right', detail: 'Message in top right', life: 3000, group: 'tr' });
    };

    const showBottomLeft = () => {
      toast.add({ severity: 'info', summary: 'Bottom Left', detail: 'Message in bottom left', life: 3000, group: 'bl' });
    };

    const showBottomCenter = () => {
      toast.add({ severity: 'info', summary: 'Bottom Center', detail: 'Message in bottom center', life: 3000, group: 'bc' });
    };

    const showBottomRight = () => {
      toast.add({ severity: 'info', summary: 'Bottom Right', detail: 'Message in bottom right', life: 3000, group: 'br' });
    };

    return { showTopLeft, showTopCenter, showTopRight, showBottomLeft, showBottomCenter, showBottomRight };
  },
  template: `
<div>
  <Toast position="top-left" group="tl" />
  <Toast position="top-center" group="tc" />
  <Toast position="top-right" group="tr" />
  <Toast position="bottom-left" group="bl" />
  <Toast position="bottom-center" group="bc" />
  <Toast position="bottom-right" group="br" />
  
  <div :style="{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px' }">
    <Button label="Top Left" @click="showTopLeft" />
    <Button label="Top Center" @click="showTopCenter" />
    <Button label="Top Right" @click="showTopRight" />
    <Button label="Bottom Left" @click="showBottomLeft" />
    <Button label="Bottom Center" @click="showBottomCenter" />
    <Button label="Bottom Right" @click="showBottomRight" />
  </div>
</div>
`,
});

