import Tabs from 'primevue/tabs';
import TabList from 'primevue/tablist';
import Tab from 'primevue/tab';
import TabPanels from 'primevue/tabpanels';
import TabPanel from 'primevue/tabpanel';

export const Template = (args) => ({
  components: { Tabs, TabList, Tab, TabPanels, TabPanel },
  setup() {
    return { args };
  },
  template: `
<div :style="{ padding: '20px' }">
  <Tabs value="0" v-bind="args">
    <TabList>
      <Tab value="0">Tab 1</Tab>
      <Tab value="1">Tab 2</Tab>
      <Tab value="2">Tab 3</Tab>
    </TabList>
    <TabPanels>
      <TabPanel value="0">
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
        </p>
      </TabPanel>
      <TabPanel value="1">
        <p>
          Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam,
          eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
        </p>
      </TabPanel>
      <TabPanel value="2">
        <p>
          At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti
          quos dolores et quas molestias excepturi sint occaecati cupiditate non provident.
        </p>
      </TabPanel>
    </TabPanels>
  </Tabs>
</div>
`,
});

export const TemplateWithIcons = (args) => ({
  components: { Tabs, TabList, Tab, TabPanels, TabPanel },
  setup() {
    return { args };
  },
  template: `
<div :style="{ padding: '20px' }">
  <Tabs value="0" v-bind="args">
    <TabList>
      <Tab value="0">
        <i class="ti ti-home" :style="{ marginRight: '0.5rem' }"></i>
        Home
      </Tab>
      <Tab value="1">
        <i class="ti ti-user" :style="{ marginRight: '0.5rem' }"></i>
        Profile
      </Tab>
      <Tab value="2">
        <i class="ti ti-settings" :style="{ marginRight: '0.5rem' }"></i>
        Settings
      </Tab>
    </TabList>
    <TabPanels>
      <TabPanel value="0">
        <p>Home content goes here.</p>
      </TabPanel>
      <TabPanel value="1">
        <p>Profile content goes here.</p>
      </TabPanel>
      <TabPanel value="2">
        <p>Settings content goes here.</p>
      </TabPanel>
    </TabPanels>
  </Tabs>
</div>
`,
});

