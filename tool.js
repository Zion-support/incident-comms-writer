'use strict';
const language = new URLSearchParams(location.search).get('lang');
if (['pt', 'es', 'fr', 'de'].includes(language) && document.documentElement.lang === 'en') {
  location.replace('./' + language + '/');
}
const form = document.querySelector('form');
const result = document.querySelector('.result');
const field = name => form.elements.namedItem(name);
const selected = name => field(name).selectedOptions[0].textContent;
const words = JSON.parse(document.getElementById('words').textContent);
function show(title, detail) {
  const box = document.createElement('section');
  const heading = document.createElement('h3');
  const body = document.createElement('p');
  heading.textContent = title;
  body.textContent = detail;
  box.append(heading, body);
  result.append(box);
}
form.addEventListener('input', () => result.replaceChildren());
form.addEventListener('submit', event => {
  event.preventDefault();
  result.replaceChildren();
  if (!form.reportValidity()) return;
  const service = field('service').value.trim();
  const impact = field('impact').value.trim();
  const timeline = words[15] + ' · ' + field('first').value + ' UTC\n' + words[16] + ' · ' + field('next').value + ' UTC';
  const summary = service + ' — ' + selected('state') + '\n' + impact;
  show(words[11], summary + '\n' + timeline);
  show(words[12], words[14] + ' · ' + summary + '\n' + timeline + '\n' + words[17]);
  show(words[13], selected('severity') + ' · ' + summary + '\n' + timeline + '\n' + words[18]);
  result.focus();
});
