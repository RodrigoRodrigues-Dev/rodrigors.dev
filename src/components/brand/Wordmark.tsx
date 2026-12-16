import { Name, Slash, Suffix, WordmarkRoot } from "./Wordmark.styles";

export function Wordmark() {
  return (
    <WordmarkRoot>
      <Slash aria-hidden="true">/</Slash>
      <Name>rodrigors</Name>
      <Suffix>.dev</Suffix>
    </WordmarkRoot>
  );
}
