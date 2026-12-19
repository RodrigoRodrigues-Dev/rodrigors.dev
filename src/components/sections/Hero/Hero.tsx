import Image from "next/image";

import { Availability } from "@/components/ui/Availability/Availability";
import { Wordmark } from "@/components/brand/Wordmark/Wordmark";
import { Button } from "@/components/ui/Button/Button";
import {
  employmentLine,
  summaryContext,
  type ExperienceSelection,
} from "@/services/content/select-experience";
import type { IsoDate, Profile } from "@/types/content";

import emblem from "./hero-emblem.png";
import employmentMark from "./employment-mark.svg";
import swordDante from "./sword-dante.png";
import swordVergil from "./sword-vergil.png";
import {
  Actions,
  AvailabilitySlot,
  Description,
  Employment,
  HeroBand,
  HeroFrame,
  HeroSection,
  MobileTools,
  Name,
  Summary,
  SummaryColumn,
  SummaryDetail,
  SummaryLabel,
  SummaryTitle,
  Title,
} from "./Hero.styles";
import { Emblem, Sword } from "./HeroArtwork.styles";

const staticColumns = [
  {
    label: "Web B2B",
    title: "React · Next.js",
    detail: "Catálogos e pedidos",
  },
  {
    label: "Mobile",
    title: "React Native · Expo",
    detail: "Aplicativos de vendas",
  },
  {
    label: "Dados locais",
    title: "APIs REST · SQLite",
    detail: "Cache e sincronização offline",
  },
] as const;

type HeroProps = {
  profile: Profile;
  selection: ExperienceSelection;
  today: IsoDate;
};

export function Hero({ profile, selection, today }: HeroProps) {
  const experience = selection.experience;

  return (
    <HeroSection id="inicio" data-chapter="inicio" data-surface="dark">
      <HeroBand>
        <HeroFrame data-content-frame>
          <Title>{profile.professionalTitle}</Title>
          <Wordmark />
          <Name>Rodrigo Rodrigues</Name>
          {profile.description ? (
            <Description data-description>
              <span data-variant="full">{profile.description}</span>
              <span data-variant="compact">
                {profile.compactDescription ?? profile.description}
              </span>
              <span data-variant="regular">
                {profile.regularDescription ?? profile.description}
              </span>
            </Description>
          ) : null}
          {selection.showHeroLine && experience ? (
            <Employment>
              <Image src={employmentMark} width={8} height={8} alt="" />
              {employmentLine(experience)}
            </Employment>
          ) : null}
          <AvailabilitySlot>
            <Availability status={profile.availability}>
              {profile.availability === "selective"
                ? "Aberto a propostas específicas"
                : "Aberto a novas oportunidades"}
            </Availability>
          </AvailabilitySlot>
          <Actions>
            <Button href="#projetos" size="hero" data-action="projects">
              Ver projetos<span data-arrow>↓</span>
            </Button>
            <Button
              href="#contato"
              variant="soft"
              size="hero"
              data-action="contact"
            >
              Entre em contato<span data-arrow>↓</span>
            </Button>
          </Actions>
          <MobileTools data-tools>
            <span data-variant="compact">
              <span data-tool>React</span>
              <span data-sep> · </span>
              <span data-tool>Next.js</span>
              <span data-sep> · </span>
              <span data-tool>React Native</span>
            </span>
            <span data-variant="regular">
              <span data-tool>React</span>
              <span data-sep> · </span>
              <span data-tool>Next.js</span>
              <span data-sep> · </span>
              <span data-tool>React Native</span>
              <span data-sep> · </span>
              <span data-tool>TypeScript</span>
            </span>
          </MobileTools>
          <Summary data-summary>
            {experience ? (
              <SummaryColumn>
                <SummaryLabel>Em produção</SummaryLabel>
                {experience.company ? (
                  <SummaryTitle>{experience.company}</SummaryTitle>
                ) : null}
                <SummaryDetail>
                  {summaryContext(experience, today)}
                </SummaryDetail>
              </SummaryColumn>
            ) : null}
            {staticColumns.map((column) => (
              <SummaryColumn key={column.label}>
                <SummaryLabel>{column.label}</SummaryLabel>
                <SummaryTitle>{column.title}</SummaryTitle>
                <SummaryDetail>{column.detail}</SummaryDetail>
              </SummaryColumn>
            ))}
          </Summary>
          <Sword data-sword="dante">
            <Image src={swordDante} alt="" fill sizes="214px" />
          </Sword>
          <Sword data-sword="vergil">
            <Image src={swordVergil} alt="" width={38} height={371} />
          </Sword>
          <Emblem data-emblem>
            <Image src={emblem} alt="" fill sizes="87px" />
          </Emblem>
        </HeroFrame>
      </HeroBand>
    </HeroSection>
  );
}
