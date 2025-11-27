import Card from 'primevue/card';
import Button from 'primevue/button';

export const Template = (args) => ({
  components: { Card, Button },
  setup() {
    return { args };
  },
  template: `
<div :style="{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '30px' }">
  <Card v-bind="args">
    <template #title>Simple Card</template>
    <template #content>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Inventore sed consequuntur error repudiandae numquam deserunt
        quisquam repellat libero asperiores earum nam nobis.
      </p>
    </template>
  </Card>

  <Card v-bind="args">
    <template #title>Advanced Card</template>
    <template #subtitle>Card subtitle</template>
    <template #content>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Inventore sed consequuntur error repudiandae numquam deserunt
        quisquam repellat libero asperiores earum nam nobis.
      </p>
    </template>
    <template #footer>
      <div :style="{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }">
        <Button label="Cancel" variant="outlined" severity="secondary" />
        <Button label="Save" />
      </div>
    </template>
  </Card>
</div>
`,
});

export const TemplateWithHeader = (args) => ({
  components: { Card, Button },
  setup() {
    return { args };
  },
  template: `
<div :style="{ display: 'grid', gap: '30px', maxWidth: '600px' }">
  <Card v-bind="args">
    <template #header>
      <img 
        alt="Card Header" 
        src="https://primefaces.org/cdn/primevue/images/usercard.png" 
        :style="{ width: '100%', borderTopLeftRadius: 'inherit', borderTopRightRadius: 'inherit' }"
      />
    </template>
    <template #title>Title</template>
    <template #subtitle>Subtitle</template>
    <template #content>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Inventore sed consequuntur error repudiandae 
        numquam deserunt quisquam repellat libero asperiores earum nam nobis, culpa ratione quam perferendis esse.
      </p>
    </template>
    <template #footer>
      <div :style="{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }">
        <Button label="Cancel" variant="outlined" severity="secondary" />
        <Button label="Save" />
      </div>
    </template>
  </Card>
</div>
`,
});

