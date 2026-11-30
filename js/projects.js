(function () {
  'use strict';

  var grid = document.getElementById('project-grid');

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) {
      node.className = className;
    }
    if (text) {
      node.textContent = text;
    }
    return node;
  }

  function render(lang) {
    var root = window.LANGS && window.LANGS[lang];
    if (!root || !grid || !root.projects) {
      return;
    }
    var dict = root.projects;
    var external = root.a11y.external;

    grid.textContent = '';

    dict.items.forEach(function (project) {
      var card = el('article', 'project-card');

      var head = el('div', 'project-head');
      head.appendChild(el('h3', 'project-name', project.name));
      head.appendChild(el('span', 'badge badge--' + project.status,
        project.status === 'done' ? dict.statusDone : dict.statusWip));
      card.appendChild(head);

      card.appendChild(el('p', 'project-desc', project.desc));

      var role = el('p', 'project-role');
      role.appendChild(el('strong', null, dict.roleLabel + ': '));
      role.appendChild(document.createTextNode(project.role));
      card.appendChild(role);

      card.appendChild(el('p', 'project-stack-label', dict.stackLabel));
      var stack = el('ul', 'tags');
      project.stack.forEach(function (item) {
        stack.appendChild(el('li', 'tag', item));
      });
      card.appendChild(stack);

      if (project.link) {
        var link = el('a', 'project-link', project.linkText);
        link.href = project.link;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.setAttribute('aria-label', project.linkText + ' — ' + external);
        card.appendChild(link);
      }

      grid.appendChild(card);
    });
  }

  document.addEventListener('langchange', function (event) {
    render(event.detail);
  });

  render(window.I18N ? window.I18N.current() : 'ru');
})();
