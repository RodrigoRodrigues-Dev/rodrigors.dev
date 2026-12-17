import { Name, Slash, Suffix, WordmarkRoot } from "./Wordmark.styles";

export function Wordmark({ size = "hero" }: { size?: "hero" | "header" }) {
  return (
    <WordmarkRoot data-size={size}>
      <Slash aria-hidden="true">/</Slash>
      <Name>rodrigors</Name>
      <Suffix>.dev</Suffix>
    </WordmarkRoot>
  );
}
