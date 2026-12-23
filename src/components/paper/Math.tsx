import katex from "katex";
export default function MathFormula({
  tex,
  display = false,
}: {
  tex: string;
  display?: boolean;
}) {
  const html = katex.renderToString(tex, {
    displayMode: display,
    throwOnError: true,
    trust: false,
    strict: "error",
    output: "htmlAndMathml",
  });
  return (
    <span
      tabIndex={display ? 0 : undefined}
      className={display ? "paper-math display-math" : "paper-math"}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
