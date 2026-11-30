// Prettier plugin that keeps a `<!-- uses: … -->` or `<!-- not-runnable -->` comment on the
// line directly above the code block it marks.
//
// The LMS and scripts/check-code-blocks.py only read one of those comments when it sits on the
// line directly above the block's fence (or above its `{% code %}` line). Prettier puts a blank
// line between an HTML comment and a code block after it, and it has no option to turn that off,
// so saving a lesson in VS Code would detach every comment from its block.
//
// Prettier never puts a blank line next to a GitBook tag such as `{% code %}`, which its
// markdown parser calls a liquidNode, when the tag and its neighbour are on adjacent lines. This
// plugin replaces Prettier's markdown parser with one that runs the original parser and then
// relabels each such comment as a liquidNode. Prettier prints a liquidNode exactly as written,
// and it prints the code block below it as usual. A comment that already has a blank line under
// it is left alone.
//
// .prettierrc.json at the root of this repository loads the plugin.

const MARKER = /^<!--\s*(uses:|not-runnable)/;

function locStart(node) {
  return node.position.start.offset;
}

function locEnd(node) {
  return node.position.end.offset;
}

function keepMarkersAttached(node) {
  const children = node.children;
  if (!Array.isArray(children)) {
    return;
  }
  for (let i = 0; i < children.length - 1; i += 1) {
    const marker = children[i];
    const next = children[i + 1];
    const isMarker = marker.type === 'html' && MARKER.test(marker.value);
    const nextIsOnNextLine = next.position.start.line === marker.position.end.line + 1;
    if (isMarker && nextIsOnNextLine) {
      marker.type = 'liquidNode';
    }
  }
  for (const child of children) {
    keepMarkersAttached(child);
  }
}

const markdownParser = {
  astFormat: 'mdast',
  locStart,
  locEnd,
  async parse(text, options) {
    // Prettier's own markdown parser is one of the plugins Prettier passes in
    const original = options.plugins
      .map((plugin) => plugin.parsers && plugin.parsers.markdown)
      .find((parser) => parser && parser !== markdownParser);
    const ast = await original.parse(text, options);
    keepMarkersAttached(ast);
    return ast;
  },
};

export const parsers = { markdown: markdownParser };
