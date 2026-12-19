import { Name, Slash, Suffix, WordmarkRoot } from "./Wordmark.styles";

export function Wordmark({ size = "hero" }: { size?: "hero" | "header" }) {
  return (
    <WordmarkRoot data-size={size}>
      <span data-mark-name>
        <Slash aria-hidden="true">/</Slash>
        <Name>rodrigors</Name>
      </span>
      <Suffix>.dev</Suffix>
    </WordmarkRoot>
  );
}
