/**
 * Flags user-facing text written straight into JSX: text children, string
 * literals inside `{}` children, and string values of the props people read
 * (placeholder, alt, aria-label, any `*Label`, `*Text` or `*Title` prop, ...).
 * UI copy lives in `src/lib/copy/es.ts` instead, so it can be found, reused and
 * reworded in one place.
 */
const TEXT_ATTRIBUTES = new Set([
  "placeholder",
  "alt",
  "fallback",
  "tooltip",
  "description",
  "subtitle",
  "heading",
  "message",
  "aria-description",
  "aria-valuetext",
  "aria-roledescription",
]);

const isTextAttribute = (element, name) =>
  typeof name === "string" &&
  (TEXT_ATTRIBUTES.has(name) || /(?:label|text|title)$/i.test(name)) &&
  // next/image's `placeholder` takes a mode ("blur"), not text.
  !(element.name.name === "Image" && name === "placeholder");

const hasLetters = (text) => /\p{L}/u.test(text.replace(/&#?\w+;/g, ""));

/** Letters in a string literal or in the static parts of a template literal. */
function hasText(expression) {
  if (expression.type === "Literal")
    return typeof expression.value === "string" && hasLetters(expression.value);
  if (expression.type === "TemplateLiteral")
    return expression.quasis.some((quasi) =>
      hasLetters(quasi.value.cooked ?? quasi.value.raw),
    );
  if (expression.type === "ConditionalExpression")
    return hasText(expression.consequent) || hasText(expression.alternate);
  if (expression.type === "LogicalExpression") return hasText(expression.right);
  return false;
}

/** @type {import("eslint").Rule.RuleModule} */
const noLiteralText = {
  meta: {
    type: "problem",
    schema: [],
    messages: {
      literalText:
        "Literal text in JSX: use the copy catalogue (src/lib/copy/es.ts).",
    },
  },
  create(context) {
    const report = (node) => context.report({ node, messageId: "literalText" });
    return {
      JSXText(node) {
        if (hasLetters(node.value)) report(node);
      },
      JSXExpressionContainer(node) {
        if (node.parent.type === "JSXAttribute") return;
        if (
          node.expression.type !== "JSXEmptyExpression" &&
          hasText(node.expression)
        )
          report(node);
      },
      JSXAttribute(node) {
        if (!node.value || !isTextAttribute(node.parent, node.name.name))
          return;
        const value =
          node.value.type === "JSXExpressionContainer"
            ? node.value.expression
            : node.value;
        if (hasText(value)) report(node.value);
      },
    };
  },
};

const plugin = { rules: { "no-literal-text": noLiteralText } };

export default plugin;
