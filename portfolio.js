const layout = document.querySelector('.views');
const work = document.querySelector('.work');
const projects = [...work.querySelectorAll('article')];
const detail = document.querySelector('dialog');
const closeButton = detail.querySelector('.detail-bar button');
const story = detail.querySelector('.story');
let current = 0;

layout.hidden = false;
for (const button of layout.querySelectorAll('button')) {
  button.addEventListener('click', () => {
    work.dataset.layout = button.dataset.view;
    for (const option of layout.querySelectorAll('button')) {
      option.setAttribute('aria-pressed', String(option === button));
    }
  });
}

// The preview uses the same three search fields as the C++ program.
function setupSearch() {
  const input = story.querySelector('input');
  const status = story.querySelector('[role="status"]');
  const results = story.querySelector('.matches');

  function search() {
    const term = input.value.trim().toLowerCase();
    results.replaceChildren();
    if (!term) {
      status.textContent = 'Enter a name, language or category.';
      return;
    }
    const found = concepts.filter(({ name, language, category }) =>
      [name, language, category].some(field => field.toLowerCase().includes(term))
    );
    status.textContent = found.length
      ? found.length + (found.length === 1 ? ' match' : ' matches')
      : 'No matches. Try “CMake” or “vector”.';

    for (const concept of found) {
      const item = document.createElement('details');
      const title = document.createElement('summary');
      const definition = document.createElement('p');
      const example = document.createElement('code');
      title.textContent = concept.name + ' · ' + concept.language;
      definition.textContent = concept.definition;
      example.textContent = concept.example;
      item.open = concept === found[0];
      item.append(title, definition, example);
      results.append(item);
    }
  }
  input.addEventListener('input', search);
  search();
}

function showProject(index) {
  current = index;
  const project = projects[index];
  const link = project.querySelector('a');
  detail.querySelector('.index').textContent = 'Project 0' + (index + 1) + ' / 0' + projects.length;
  detail.querySelector('h2').textContent = link.textContent;
  detail.querySelector('a').href = link.href;
  story.replaceChildren(project.querySelector('template').content.cloneNode(true));
  if (story.querySelector('.demo')) {
    setupSearch();
  } else {
    story.append(project.querySelector('img').cloneNode());
  }
  if (!detail.open) detail.showModal();
  detail.scrollTop = 0;
  story.parentElement.scrollTop = 0;
  closeButton.focus({ preventScroll: true });
}

// Plain links still go to GitHub without JavaScript or on a modified click.
if (typeof detail.showModal === 'function') {
  projects.forEach((project, index) => {
    const link = project.querySelector('h3 a');
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.shiftKey || event.metaKey || event.altKey) return;
      event.preventDefault();
      showProject(index);
    });
  });
  closeButton.addEventListener('click', () => detail.close());
  detail.querySelector('.actions button').addEventListener('click', () => {
    showProject((current + 1) % projects.length);
  });
  detail.addEventListener('click', event => {
    if (event.target !== detail) return;
    const box = detail.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) detail.close();
  });
}
