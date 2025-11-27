import AutoComplete from 'primevue/autocomplete';
import { ref } from 'vue';

export const Template = (args) => ({
  components: { AutoComplete },
  setup() {
    const countries = [
      'Австралия',
      'Австрия',
      'Азербайджан',
      'Албания',
      'Алжир',
      'Англия',
      'Аргентина',
      'Армения',
      'Беларусь',
      'Бельгия',
      'Болгария',
      'Бразилия',
      'Венгрия',
      'Вьетнам',
      'Германия',
      'Греция',
      'Грузия',
      'Дания',
      'Египет',
      'Израиль',
      'Индия',
      'Индонезия',
      'Иордания',
      'Ирак',
      'Иран',
      'Ирландия',
      'Исландия',
      'Испания',
      'Италия',
      'Казахстан',
      'Канада',
      'Кипр',
      'Китай',
      'Латвия',
      'Литва',
      'Люксембург',
      'Мексика',
      'Молдова',
      'Нидерланды',
      'Норвегия',
      'Польша',
      'Португалия',
      'Россия',
      'Румыния',
      'Сербия',
      'Словакия',
      'Словения',
      'США',
      'Таиланд',
      'Турция',
      'Узбекистан',
      'Украина',
      'Финляндия',
      'Франция',
      'Хорватия',
      'Черногория',
      'Чехия',
      'Швейцария',
      'Швеция',
      'Эстония',
      'Южная Корея',
      'Япония',
    ];

    const filteredCountries = ref([]);

    const search = (event) => {
      const query = event.query.toLowerCase();
      filteredCountries.value = countries.filter((country) =>
        country.toLowerCase().includes(query)
      );
    };

    const defaultValue = args.multiple ? ['Россия', 'Германия'] : 'Россия';

    return { args, filteredCountries, search, defaultValue };
  },
  template: `
<div :style="{ display: 'grid', gridTemplateColumns: 'repeat(3, max-content)', gap: '15px', alignItems: 'center', justifyItems: 'center' }">
  <span></span>
  <span></span>
  <span><code>v-model</code></span>

  <span :style="{ justifySelf: 'flex-start' }"></span>
  <AutoComplete 
    :suggestions="filteredCountries" 
    @complete="search"
    placeholder="Выберите страну"
    :style="{ width: '300px' }"
    v-bind="args"
  />
  <AutoComplete 
    :suggestions="filteredCountries" 
    @complete="search"
    placeholder="Выберите страну"
    :default-value="defaultValue"
    :style="{ width: '300px' }"
    v-bind="args"
  />

  <span :style="{ justifySelf: 'flex-start' }"><code>loading</code></span>
  <AutoComplete 
    :suggestions="filteredCountries" 
    @complete="search"
    placeholder="Выберите страну"
    loading
    :style="{ width: '300px' }"
    v-bind="args"
  />
  <AutoComplete 
    :suggestions="filteredCountries" 
    @complete="search"
    placeholder="Выберите страну"
    :default-value="defaultValue"
    loading
    :style="{ width: '300px' }"
    v-bind="args"
  />

  <span :style="{ justifySelf: 'flex-start' }"><code>invalid</code></span>
  <AutoComplete 
    :suggestions="filteredCountries" 
    @complete="search"
    placeholder="Выберите страну"
    invalid
    :style="{ width: '300px' }"
    v-bind="args"
  />
  <AutoComplete 
    :suggestions="filteredCountries" 
    @complete="search"
    placeholder="Выберите страну"
    :default-value="defaultValue"
    invalid
    :style="{ width: '300px' }"
    v-bind="args"
  />

  <span :style="{ justifySelf: 'flex-start' }"><code>disabled</code></span>
  <AutoComplete 
    :suggestions="filteredCountries" 
    @complete="search"
    placeholder="Выберите страну"
    disabled
    :style="{ width: '300px' }"
    v-bind="args"
  />
  <AutoComplete 
    :suggestions="filteredCountries" 
    @complete="search"
    placeholder="Выберите страну"
    :default-value="defaultValue"
    disabled
    :style="{ width: '300px' }"
    v-bind="args"
  />
</div>
`,
});


