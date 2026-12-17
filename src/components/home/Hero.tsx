import Image from "next/image";

import { Availability } from "@/components/availability/Availability";
import { Wordmark } from "@/components/brand/Wordmark";
import { Button } from "@/components/button/Button";
import {
  employmentLine,
  summaryContext,
  type ExperienceSelection,
} from "@/services/content/select-experience";
import type { IsoDate, Profile } from "@/types/content";

import employmentMark from "./employment-mark.svg";
import sword from "./sword-dante.png";
import {
  Actions,
  Description,
  Employment,
  HeroSection,
  Name,
  Summary,
  SummaryColumn,
  SummaryDetail,
  SummaryLabel,
  SummaryTitle,
  Sword,
  Title,
} from "./Hero.styles";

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
    <HeroSection id="inicio" data-chapter="inicio">
      <Title>{profile.professionalTitle}</Title>
      <Wordmark />
      <Name>Rodrigo Rodrigues</Name>
      {profile.description ? (
        <Description>{profile.description}</Description>
      ) : null}
      {selection.showHeroLine && experience ? (
        <Employment>
          <Image src={employmentMark} width={8} height={8} alt="" />
          {employmentLine(experience)}
        </Employment>
      ) : null}
      <Availability status={profile.availability}>
        {profile.availability === "selective"
          ? "Aberto a propostas específicas"
          : "Aberto a novas oportunidades"}
      </Availability>
      <Actions>
        <Button href="#projetos" size="hero">
          Ver projetos ↓
        </Button>
        <Button href="#contato" variant="soft" size="hero">
          Entre em contato ↓
        </Button>
      </Actions>
      <Summary>
        {experience ? (
          <SummaryColumn>
            <SummaryLabel>Em produção</SummaryLabel>
            {experience.company ? (
              <SummaryTitle>{experience.company}</SummaryTitle>
            ) : null}
            <SummaryDetail>{summaryContext(experience, today)}</SummaryDetail>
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
      <Sword>
        <Image
          src={sword}
          alt=""
          sizes="214px"
          style={{ width: "100%", height: "auto" }}
        />
      </Sword>
    </HeroSection>
  );
}
