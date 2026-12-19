import { Availability } from "@/components/ui/Availability/Availability";
import { Button } from "@/components/ui/Button/Button";
import { Monogram } from "@/components/brand/Monogram/Monogram";
import { Wordmark } from "@/components/brand/Wordmark/Wordmark";
import { ThemeSelector } from "@/components/theme/ThemeSelector/ThemeSelector";

import {
  ComponentRow,
  ContrastList,
  ContrastSample,
  Lead,
  Page,
  ProofPanel,
  Section,
  SectionTitle,
  Specimen,
  Swatch,
  SwatchColor,
  SwatchGrid,
  SwatchName,
  TextLink,
  Title,
} from "./Foundation.styles";

const primitives = [
  ["dante / ivory", "--palette-dante-ivory"],
  ["dante / black", "--palette-dante-black"],
  ["dante / ink", "--palette-dante-ink"],
  ["dante / dark", "--palette-dante-dark"],
  ["dante / red", "--palette-dante-red"],
  ["dante / deep", "--palette-dante-deep"],
  ["dante / accent", "--palette-dante-accent"],
  ["dante / line", "--palette-dante-line"],
  ["dante / light line", "--palette-dante-light-line"],
  ["dante / text secondary", "--palette-dante-text-secondary"],
  ["dante / text on light", "--palette-dante-text-on-light"],
  ["dante / silver", "--palette-dante-silver"],
  ["vergil / neutral 50", "--palette-vergil-neutral-50"],
  ["vergil / neutral 100", "--palette-vergil-neutral-100"],
  ["vergil / neutral 200", "--palette-vergil-neutral-200"],
  ["vergil / neutral 400", "--palette-vergil-neutral-400"],
  ["vergil / neutral 600", "--palette-vergil-neutral-600"],
  ["vergil / neutral 700", "--palette-vergil-neutral-700"],
  ["vergil / neutral 800", "--palette-vergil-neutral-800"],
  ["vergil / neutral 950", "--palette-vergil-neutral-950"],
  ["vergil / blue 200", "--palette-vergil-blue-200"],
  ["vergil / blue 600", "--palette-vergil-blue-600"],
  ["vergil / blue 800", "--palette-vergil-blue-800"],
  ["vergil / text on dark", "--palette-vergil-text-on-dark"],
] as const;

const semantics = [
  ["background", "--color-background"],
  ["surface", "--color-surface"],
  ["surface raised", "--color-surface-raised"],
  ["text primary", "--color-text-primary"],
  ["text secondary", "--color-text-secondary"],
  ["text inverse", "--color-text-inverse"],
  ["accent", "--color-accent"],
  ["border", "--color-border"],
  ["focus on light", "--color-focus-on-light"],
  ["focus on dark", "--color-focus-on-dark"],
] as const;

export function FoundationView() {
  return (
    <Page>
      <Title>Fundação visual</Title>
      <Lead>
        Página temporária para conferir fontes, cores e temas. Não é a Home
        definitiva e não deve ser indexada.
      </Lead>
      <ThemeSelector />
      <TextLink href="/">Voltar ao início</TextLink>

      <Section aria-labelledby="components-heading">
        <SectionTitle id="components-heading">Componentes</SectionTitle>
        <ComponentRow>
          <Button href="/#projetos">Ver projetos ↓</Button>
          <Button size="compact" href="/#projetos">
            Ver projetos ↓
          </Button>
        </ComponentRow>
      </Section>

      <Section aria-labelledby="fonts-heading">
        <SectionTitle id="fonts-heading">Fontes</SectionTitle>
        <Specimen style={{ fontFamily: "var(--font-barlow)", fontWeight: 400 }}>
          Barlow Regular — Desenvolvo sistemas de vendas na web e aplicativos.
        </Specimen>
        <Specimen style={{ fontFamily: "var(--font-barlow)", fontWeight: 500 }}>
          Barlow Medium — Rodrigo Rodrigues, desenvolvedor front-end.
        </Specimen>
        <Specimen style={{ fontFamily: "var(--font-barlow)", fontWeight: 600 }}>
          Barlow SemiBold — rodrigors
        </Specimen>
        <Specimen
          style={{
            fontFamily: "var(--font-barlow-condensed)",
            fontWeight: 800,
          }}
        >
          BARLOW CONDENSED — PROJETOS SELECIONADOS
        </Specimen>
        <Specimen
          style={{ fontFamily: "var(--font-ibm-plex-mono)", fontWeight: 400 }}
        >
          IBM Plex Mono — aparência / currículo
        </Specimen>
        <Specimen
          style={{ fontFamily: "var(--font-cormorant)", fontWeight: 500 }}
        >
          Cormorant Garamond — 01
        </Specimen>
      </Section>

      <Section aria-labelledby="palette-heading">
        <SectionTitle id="palette-heading">Paleta</SectionTitle>
        <SwatchGrid>
          {primitives.map(([name, token]) => (
            <Swatch key={token}>
              <SwatchColor $token={token} />
              <SwatchName>{name}</SwatchName>
            </Swatch>
          ))}
        </SwatchGrid>
      </Section>

      <Section aria-labelledby="surface-heading">
        <SectionTitle id="surface-heading">Superfícies do tema</SectionTitle>
        <SwatchGrid>
          {semantics.map(([name, token]) => (
            <Swatch key={token}>
              <SwatchColor $token={token} />
              <SwatchName>{name}</SwatchName>
            </Swatch>
          ))}
        </SwatchGrid>
        <ProofPanel data-surface="dark" data-testid="styled-proof">
          <Wordmark />
          <ComponentRow>
            <Button variant="secondary">Entre em contato</Button>
            <Button variant="secondary" size="compact">
              Entre em contato
            </Button>
          </ComponentRow>
          <Availability status="open">
            Aberto a novas oportunidades
          </Availability>
          <Availability status="closed">Não deve aparecer</Availability>
          <Monogram />
          <TextLink href="#fonts-heading">Foco na superfície escura</TextLink>
        </ProofPanel>
      </Section>

      <Section aria-labelledby="contrast-heading">
        <SectionTitle id="contrast-heading">Contraste e foco</SectionTitle>
        <ContrastList>
          <ContrastSample $surface="page">
            Texto principal sobre a página.
          </ContrastSample>
          <ContrastSample $surface="inverse">
            Texto inverso sobre a superfície escura.
          </ContrastSample>
          <ContrastSample $surface="accent">
            Texto sobre a cor de acento.
          </ContrastSample>
        </ContrastList>
      </Section>
    </Page>
  );
}
