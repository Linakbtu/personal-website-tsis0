(function () {
  'use strict';

  var STORAGE_KEY = 'portfolio.language';
  var DEFAULT_LANG = 'ru';
  var current = DEFAULT_LANG;

  var LANGS = {};

  // build the language list only from files that actually loaded, so one
  // missing js/lang/*.js degrades to two languages instead of breaking init
  if (window.LANG_KK) { LANGS.kk = window.LANG_KK; }
  if (window.LANG_RU) { LANGS.ru = window.LANG_RU; }
  if (window.LANG_EN) { LANGS.en = window.LANG_EN; }

  window.LANGS = LANGS;

  function resolve(dict, path) {
    return path.split('.').reduce(function (node, key) {
      return node ? node[key] : undefined;
    }, dict);
  }

  function renderList(listEl, items, type) {
    listEl.textContent = '';

    items.forEach(function (item) {
      if (type === 'course') {
        var li = document.createElement('li');
        var name = document.createElement('span');
        name.className = 'course-name';
        name.textContent = item.name;
        var desc = document.createElement('span');
        desc.className = 'course-desc';
        desc.textContent = item.desc;
        li.appendChild(name);
        li.appendChild(desc);
        listEl.appendChild(li);
      } else if (type === 'tag') {
        var tag = document.createElement('li');
        tag.className = 'tag';
        tag.textContent = item;
        listEl.appendChild(tag);
      } else {
        var plain = document.createElement('li');
        plain.textContent = item;
        listEl.appendChild(plain);
      }
    });
  }

  function apply(lang) {
    var dict = LANGS[lang];

    document.documentElement.lang = lang;
    document.title = dict.meta.title;

    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', dict.meta.description);
    }

    document.querySelectorAll('[data-i18n]').forEach(function (node) {
      var value = resolve(dict, node.getAttribute('data-i18n'));
      if (typeof value === 'string') {
        node.textContent = value;
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (node) {
      var value = resolve(dict, node.getAttribute('data-i18n-aria'));
      if (typeof value === 'string') {
        node.setAttribute('aria-label', value);
      }
    });

    document.querySelectorAll('[data-i18n-list]').forEach(function (listEl) {
      var value = resolve(dict, listEl.getAttribute('data-i18n-list'));
      if (Array.isArray(value)) {
        renderList(listEl, value, listEl.getAttribute('data-list-type') || 'plain');
      }
    });

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      var active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    document.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
  }

  function setLanguage(lang) {
    if (!LANGS[lang]) {
      return;
    }
    current = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* storage unavailable (e.g. some private modes) — language still applies for this visit */
    }
    apply(lang);
  }

  function getStoredLang() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return null;
    }
  }

  document.querySelectorAll('.lang-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      setLanguage(btn.getAttribute('data-lang'));
    });
  });

  var stored = getStoredLang();
  current = (stored && LANGS[stored]) ? stored : (LANGS[DEFAULT_LANG] ? DEFAULT_LANG : Object.keys(LANGS)[0]);
  apply(current); // also syncs aria-pressed/is-active on first load, in case the HTML default doesn't match a saved language

  window.I18N = {
    current: function () { return current; },
    set: setLanguage
  };
})();
