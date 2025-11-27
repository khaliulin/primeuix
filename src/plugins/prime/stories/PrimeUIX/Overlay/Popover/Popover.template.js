import Popover from 'primevue/popover';
import Button from 'primevue/button';
import { ref } from 'vue';

export const Template = (args) => ({
  components: { Popover, Button },
  setup() {
    const op = ref();
    const toggle = (event) => {
      op.value.toggle(event);
    };
    return { args, op, toggle };
  },
  template: `
<div :style="{ display: 'flex', justifyContent: 'center', padding: '50px' }">
  <Button label="Show Popover" @click="toggle" />
  <Popover ref="op" v-bind="args">
    <div :style="{ padding: '1rem' }">
      <h4>Popover Header</h4>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.
      </p>
    </div>
  </Popover>
</div>
`,
});

export const TemplateWithList = (args) => ({
  components: { Popover, Button },
  setup() {
    const op = ref();
    const toggle = (event) => {
      op.value.toggle(event);
    };
    return { args, op, toggle };
  },
  template: `
<div :style="{ display: 'flex', justifyContent: 'center', padding: '50px' }">
  <Button label="Show Menu" @click="toggle" icon="ti ti-menu-2" />
  <Popover ref="op" v-bind="args">
    <div :style="{ padding: '0.5rem' }">
      <ul :style="{ listStyle: 'none', padding: 0, margin: 0 }">
        <li :style="{ padding: '0.75rem 1rem', cursor: 'pointer', borderRadius: '4px' }" 
            @mouseover="$event.target.style.background = '#f3f4f6'"
            @mouseleave="$event.target.style.background = 'transparent'">
          Menu Item 1
        </li>
        <li :style="{ padding: '0.75rem 1rem', cursor: 'pointer', borderRadius: '4px' }"
            @mouseover="$event.target.style.background = '#f3f4f6'"
            @mouseleave="$event.target.style.background = 'transparent'">
          Menu Item 2
        </li>
        <li :style="{ padding: '0.75rem 1rem', cursor: 'pointer', borderRadius: '4px' }"
            @mouseover="$event.target.style.background = '#f3f4f6'"
            @mouseleave="$event.target.style.background = 'transparent'">
          Menu Item 3
        </li>
      </ul>
    </div>
  </Popover>
</div>
`,
});

