const panel = document.querySelector('#panel');
const installButton = document.querySelector('#install');
let installPrompt;

const descriptions = {
  Transfer: 'Transfers are unavailable in this preview.',
  'Zelle®': 'Zelle payments are unavailable in this preview.',
  Deposit: 'Check deposits are unavailable in this preview.',
  Menu: 'This preview includes sample accounts and navigation.',
  'Bonus offer': 'This banner displays the sample offer from the reference.'
};

document.querySelector('.account-filter select').addEventListener('change', event => {
  const group = event.target.value;
  document.querySelectorAll('[data-group]').forEach(account => {
    account.hidden = account.dataset.disabled === 'true' || (group !== 'all' && account.dataset.group !== group);
  });
  const offer = document.querySelector('.banner');
  offer.hidden = offer.dataset.disabled === 'true' || group === 'business';
});
document.querySelector('#accounts-tab').addEventListener('click', () => {
  window.scrollTo(0, 0);
});

document.querySelectorAll('[data-panel]').forEach(button => {
  button.addEventListener('click', () => {
    const title = button.dataset.panel;
    document.querySelector('#panel-title').textContent = title;
    document.querySelector('#panel-copy').textContent =
      (button.classList.contains('more') ? undefined : descriptions[title]) ?? 'This account displays a sample balance.';
    document.querySelector('#customize-button').hidden = title !== 'Menu';
    installButton.hidden = title !== 'Menu' || !installPrompt;
    panel.showModal();
  });
});

window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  installPrompt = event;
  if (panel.open && document.querySelector('#panel-title').textContent === 'Menu') {
    installButton.hidden = false;
  }
});
installButton.addEventListener('click', () => {
  const prompt = installPrompt;
  installPrompt = undefined;
  installButton.hidden = true;
  if (prompt) prompt.prompt();
});

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(console.error);
}
