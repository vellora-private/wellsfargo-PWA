const editor = document.querySelector('#customize');
const editButton = document.querySelector('#customize-button');
const form = document.querySelector('#customize-form');
const fields = document.querySelector('#settings-fields');
const settingsStatus = document.querySelector('#settings-status');
const storageKey = 'account-summary-customizations';

function textField(label, node) {
  return { label, read: () => node.textContent, write: value => { node.textContent = value; } };
}

const header = document.querySelector('header');
const offer = document.querySelector('.banner');
const offerText = offer.lastChild;
const filter = document.querySelector('.account-filter select');
const accounts = [...document.querySelectorAll('[data-group]')];
const sections = [
  ['Header and filter', [
    textField('Header title', header.querySelector('b')),
    { label: 'Header color', type: 'color', read: () => '#b72d2c', write: value => { header.style.backgroundColor = value; } },
    ...[...filter.options].map((option, index) => textField(['All accounts label', 'Business label', 'Personal label'][index], option))
  ]],
  ...accounts.map((account, index) => {
    const [number, balanceLabel] = account.querySelectorAll('small');
    const options = account.querySelector('.more');
    return ['Account ' + (index + 1), [
      { label: 'Account name', type: 'textarea', read: () => account.querySelector('h2').innerText, write: value => {
        account.querySelector('h2').textContent = value;
        options.dataset.panel = value;
        options.setAttribute('aria-label', value + ' options');
      } },
      textField('Account ending', number),
      textField('Balance', account.querySelector('strong')),
      textField('Balance caption', balanceLabel),
      { label: 'Account group', choices: { business: 'Business', personal: 'Personal' },
        read: () => account.dataset.group, write: value => { account.dataset.group = value; } },
      { label: 'Show account', type: 'checkbox', read: () => true,
        write: value => { account.dataset.disabled = String(!value); } }
    ]];
  }),
  ['Offer and navigation', [
    textField('Offer text', offerText),
    { label: 'Show offer', type: 'checkbox', read: () => true,
      write: value => { offer.dataset.disabled = String(!value); } },
    ...[...document.querySelectorAll('nav button')].map(button => textField(button.textContent.trim() + ' tab label', button.lastChild))
  ]]
];

const definitions = sections.flatMap(([, definitions]) => definitions);
const defaults = definitions.map(field => field.read());
let settings = defaults.slice();
try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (Array.isArray(saved)) {
    settings = defaults.map((value, index) => typeof saved[index] === typeof value ? saved[index] : value);
  }
} catch (error) {
  console.warn('Could not load dashboard settings', error);
}

function applySettings(values) {
  definitions.forEach((field, index) => field.write(values[index]));
  filter.dispatchEvent(new Event('change'));
}

let index = 0;
for (const [title, definitions] of sections) {
  const group = document.createElement('fieldset');
  const legend = document.createElement('legend');
  legend.textContent = title;
  group.append(legend);
  for (const definition of definitions) {
    const label = document.createElement('label');
    label.textContent = definition.label;
    const input = document.createElement(definition.choices ? 'select' : definition.type === 'textarea' ? 'textarea' : 'input');
    if (definition.choices) {
      for (const [value, name] of Object.entries(definition.choices)) input.add(new Option(name, value));
    } else {
      if (input.tagName === 'INPUT') input.type = definition.type || 'text';
      input.maxLength = 120;
    }
    input.name = String(index++);
    label.append(input);
    group.append(label);
  }
  fields.append(group);
}

function fillForm(values) {
  values.forEach((value, index) => {
    const input = form.elements.namedItem(String(index));
    if (input.type === 'checkbox') input.checked = value;
    else input.value = value;
  });
}

editButton.addEventListener('click', () => {
  fillForm(settings);
  settingsStatus.textContent = '';
  panel.close();
  editor.showModal();
});
document.querySelector('#cancel-customize').addEventListener('click', () => editor.close());
document.querySelector('#reset-customize').addEventListener('click', () => {
  fillForm(defaults);
  settingsStatus.textContent = 'Defaults loaded. Save changes to apply them.';
});
form.addEventListener('submit', event => {
  event.preventDefault();
  settings = definitions.map((_, index) => {
    const input = form.elements.namedItem(String(index));
    return input.type === 'checkbox' ? input.checked : input.value;
  });
  applySettings(settings);
  try {
    localStorage.setItem(storageKey, JSON.stringify(settings));
    editor.close();
  } catch {
    settingsStatus.textContent = 'Changes are applied for this session. Browser storage is unavailable.';
  }
});

applySettings(settings);
