import Accordion from 'primevue/accordion';
import AccordionPanel from 'primevue/accordionpanel';
import AccordionHeader from 'primevue/accordionheader';
import AccordionContent from 'primevue/accordioncontent';

export const Template = (args) => ({
  components: { Accordion, AccordionPanel, AccordionHeader, AccordionContent },
  setup() {
    return { args };
  },
  template: `
<div :style="{ display: 'grid', gap: '30px' }">
  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Default</label>
    <Accordion v-bind="args">
      <AccordionPanel value="0">
        <AccordionHeader>Header I</AccordionHeader>
        <AccordionContent>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </AccordionContent>
      </AccordionPanel>
      <AccordionPanel value="1">
        <AccordionHeader>Header II</AccordionHeader>
        <AccordionContent>
          <p>
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.
          </p>
        </AccordionContent>
      </AccordionPanel>
      <AccordionPanel value="2">
        <AccordionHeader>Header III</AccordionHeader>
        <AccordionContent>
          <p>
            At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum.
          </p>
        </AccordionContent>
      </AccordionPanel>
    </Accordion>
  </div>
</div>
`,
});

export const TemplateMultiple = (args) => ({
  components: { Accordion, AccordionPanel, AccordionHeader, AccordionContent },
  setup() {
    return { args };
  },
  template: `
<div :style="{ display: 'grid', gap: '30px' }">
  <div>
    <label :style="{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }">Multiple Mode</label>
    <Accordion multiple v-bind="args">
      <AccordionPanel value="0">
        <AccordionHeader>Header I</AccordionHeader>
        <AccordionContent>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </AccordionContent>
      </AccordionPanel>
      <AccordionPanel value="1">
        <AccordionHeader>Header II</AccordionHeader>
        <AccordionContent>
          <p>
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.
          </p>
        </AccordionContent>
      </AccordionPanel>
      <AccordionPanel value="2">
        <AccordionHeader>Header III</AccordionHeader>
        <AccordionContent>
          <p>
            At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum.
          </p>
        </AccordionContent>
      </AccordionPanel>
    </Accordion>
  </div>
</div>
`,
});

