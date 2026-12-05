import { ScriptOnce } from '@tanstack/react-router'

const EXTENSION_ATTRS = [
  'bis_skin_checked',
  'bis_register',
  'bis_use',
  'bis_size',
  'bis_id',
  'data-gr-ext-installed',
  'data-new-gr-c-s-check-loaded',
  'cz-shortcut-listen',
  'data-lt-installed',
  'data-darkreader-mode',
  'data-darkreader-scheme',
  'data-1p-ignore',
  'data-lpignore',
]

// Synchronous head bootstrap: initializes theme and strips extension-injected attributes
const HEAD_BOOTSTRAP_SCRIPT = `
(function() {
  try {
    var theme = localStorage.getItem('theme');
    if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (_) {}

  var exact = ${JSON.stringify(EXTENSION_ATTRS)};
  var isExtAttr = function(name) {
    if (!name) return false;
    if (exact.indexOf(name) !== -1) return true;
    return (
      name.indexOf('bis_') === 0 ||
      name.indexOf('__processed_') === 0 ||
      name.indexOf('data-bis-') === 0 ||
      name.indexOf('data-darkreader-inline-') === 0
    );
  };
  var isExtTag = function(el) {
    if (!el || !el.tagName) return false;
    var tag = el.tagName;
    if (tag !== 'SCRIPT' && tag !== 'LINK') return false;
    var ref = el.getAttribute('src') || el.getAttribute('href') || '';
    return ref.indexOf('chrome-extension://') === 0 || ref.indexOf('moz-extension://') === 0;
  };
  var cleanEl = function(el) {
    if (!el || el.nodeType !== 1 || isExtTag(el)) return;
    var attrs = el.attributes;
    for (var i = attrs.length - 1; i >= 0; i--) {
      var name = attrs[i].name;
      if (isExtAttr(name)) el.removeAttribute(name);
    }
  };
  var cleanTree = function(root) {
    if (!root || root.nodeType !== 1) return;
    cleanEl(root);
    var all = root.getElementsByTagName('*');
    for (var i = 0; i < all.length; i++) cleanEl(all[i]);
  };
  window.__cleanExtAttrs = function() {
    cleanTree(document.documentElement);
  };
  window.__cleanExtAttrs();

  try {
    var observer = new MutationObserver(function(mutations) {
      for (var i = 0; i < mutations.length; i++) {
        var m = mutations[i];
        if (m.type === 'attributes') {
          if (isExtAttr(m.attributeName) && !isExtTag(m.target)) {
            m.target.removeAttribute(m.attributeName);
          }
        } else if (m.type === 'childList') {
          for (var j = 0; j < m.addedNodes.length; j++) {
            cleanTree(m.addedNodes[j]);
          }
        }
      }
    });
    observer.observe(document.documentElement, {
      attributes: true,
      childList: true,
      subtree: true,
    });
    window.addEventListener('load', function() {
      window.setTimeout(function() {
        observer.disconnect();
      }, 4000);
    }, { once: true });
  } catch (_) {}
})();
`.trim()

// Server-only head script via ScriptOnce (never hydrated on client)
export function HydrationFixScript() {
  return <ScriptOnce children={HEAD_BOOTSTRAP_SCRIPT} />
}

// Final synchronous attribute sweep in body right before React hydration
export function PreHydrationCleanScript() {
  return (
    <ScriptOnce children="if(window.__cleanExtAttrs)window.__cleanExtAttrs();" />
  )
}
