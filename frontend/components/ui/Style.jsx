// Puts a component's own CSS on the page, once, however many times it is used.
// layer: "base" for global rules, "component" for components, "page" for pages.
// A later layer always wins over an earlier one, so a page can adjust a component.

function shortHash(text) {
  let hash = 5381;
  for (let i = 0; i < text.length; i += 1) hash = (hash * 33) ^ text.charCodeAt(i);
  return (hash >>> 0).toString(36);
}

export default function Style({ id, css, layer = 'component' }) {
  return (
    <style href={`${id}-${shortHash(css)}`} precedence={layer}>
      {`@layer base, component, page;@layer ${layer}{${css}}`}
    </style>
  );
}
