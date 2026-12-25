import { Fragment } from "react";
import Image from "next/image";

import { Availability } from "@/components/ui/Availability/Availability";
import { Wordmark } from "@/components/brand/Wordmark/Wordmark";
import { Button } from "@/components/ui/Button/Button";
import { availabilityLabel } from "@/services/content/availability";
import {
  employmentLine,
  summaryContext,
  summaryLabel,
  type ExperienceSelection,
} from "@/services/content/select-experience";
import type {
  IsoDate,
  OpeningHighlight,
  OpeningTechnology,
  Profile,
} from "@/types/content";

import crestDante from "@/assets/images/hero/crest-dante.png";
import crestVergil from "@/assets/images/hero/crest-vergil.png";
import emblem from "@/assets/images/hero/hero-emblem.webp";
import swordDante from "@/assets/images/hero/sword-dante.webp";
import swordVergil from "@/assets/images/hero/sword-vergil.webp";
import employmentMark from "@/assets/icons/employment-mark.svg";
import { heroAirNoiseUrl } from "@/components/sections/Hero/model/heroAirNoise";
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
import { Emblem, HeroCrest, Sword } from "./HeroArtwork.styles";
import { HeroOpening } from "./motion/HeroOpening";
import { HeroThemeMotion } from "./motion/HeroThemeMotion";
import { HeroModelArtwork } from "./model/HeroModelArtwork";

type HeroProps = {
  profile: Profile;
  selection: ExperienceSelection;
  today: IsoDate;
  technologies: OpeningTechnology[];
  highlights: OpeningHighlight[];
  showProjectsLink?: boolean;
};

function TechnologyLine({ items }: { items: OpeningTechnology[] }) {
  return items.map((item, index) => (
    <Fragment key={item.id}>
      {index > 0 ? <span data-sep> · </span> : null}
      <span data-tool>{item.name}</span>
    </Fragment>
  ));
}

export function Hero({
  profile,
  selection,
  today,
  technologies,
  highlights,
  showProjectsLink = true,
}: HeroProps) {
  const experience = selection.experience;
  const availabilityText = availabilityLabel(profile.availability);
  const experienceLabel = summaryLabel(selection);
  const compactTechnologies = technologies.filter((item) => item.showInCompact);
  const showSummary = Boolean(experience) || highlights.length > 0;
  const hero3d = process.env.NEXT_PUBLIC_ENABLE_HERO_3D === "true";

  return (
    <HeroSection
      data-mobile-art={
        hero3d && process.env.NEXT_PUBLIC_HERO_3D_MOBILE === "true"
          ? ""
          : undefined
      }
      id="inicio"
      data-chapter="inicio"
      data-surface="dark"
    >
      {hero3d ? (
        <div
          data-hero-air=""
          data-tone="dante"
          aria-hidden="true"
          suppressHydrationWarning
          style={{ ["--air-noise" as string]: `url(${heroAirNoiseUrl})` }}
        >
          <div data-ambient="" />
          <div data-impact="" />
        </div>
      ) : null}
      <HeroBand>
        <HeroFrame data-content-frame>
          <HeroCrest data-hero-crest aria-hidden="true">
            <Image
              src={crestDante}
              data-crest="dante"
              alt=""
              width={176}
              height={176}
              sizes="(max-width: 768px) 30vw, 176px"
              priority
            />
            <Image
              src={crestVergil}
              data-crest="vergil"
              alt=""
              width={176}
              height={176}
              sizes="(max-width: 768px) 30vw, 176px"
              priority
            />
          </HeroCrest>
          <Title data-opening-group="title">{profile.professionalTitle}</Title>
          <div data-opening-group="mark">
            <Wordmark />
          </div>
          <Name data-opening-group="name">{profile.displayName}</Name>
          {profile.description ? (
            <Description data-description data-opening-group="description">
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
            <Employment data-opening-group="description">
              <Image src={employmentMark} width={8} height={8} alt="" />
              {employmentLine(experience)}
            </Employment>
          ) : null}
          <AvailabilitySlot data-opening-group="description">
            {availabilityText ? (
              <Availability status={profile.availability}>
                {availabilityText}
              </Availability>
            ) : null}
          </AvailabilitySlot>
          <Actions data-opening-group="actions">
            {showProjectsLink ? (
              <Button href="#projetos" size="hero" data-action="projects">
                Ver projetos
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.6"
                >
                  <path d="M4 7L12 13L21 4M5 14L12 20L20 11" />
                </svg>
              </Button>
            ) : null}
            <Button
              href="#contato"
              variant="soft"
              size="hero"
              data-action="contact"
            >
              Entre em contato
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.6"
              >
                <path d="M4 7L12 13L21 4M5 14L12 20L20 11" />
              </svg>
            </Button>
          </Actions>
          {technologies.length > 0 ? (
            <MobileTools data-tools data-opening-group="tools">
              {compactTechnologies.length > 0 ? (
                <span data-variant="compact">
                  <TechnologyLine items={compactTechnologies} />
                </span>
              ) : null}
              <span data-variant="regular">
                <TechnologyLine items={technologies} />
              </span>
            </MobileTools>
          ) : null}
          {showSummary ? (
            <Summary data-summary data-opening-group="tools">
              {experience && experienceLabel ? (
                <SummaryColumn>
                  <SummaryLabel>{experienceLabel}</SummaryLabel>
                  {experience.company ? (
                    <SummaryTitle>{experience.company}</SummaryTitle>
                  ) : null}
                  <SummaryDetail>
                    {summaryContext(experience, today)}
                  </SummaryDetail>
                </SummaryColumn>
              ) : null}
              {highlights.map((highlight) => (
                <SummaryColumn key={highlight.id}>
                  <SummaryLabel>{highlight.label}</SummaryLabel>
                  <SummaryTitle>{highlight.title}</SummaryTitle>
                  <SummaryDetail>{highlight.detail}</SummaryDetail>
                </SummaryColumn>
              ))}
            </Summary>
          ) : null}
          <Sword data-sword="dante">
            <Image
              src={swordDante}
              alt=""
              fill
              sizes="(min-width: 1920px) 274px, (min-width: 1440px) 257px, (min-width: 1280px) 193px, (min-width: 1024px) 187px, 169px"
            />
          </Sword>
          <Sword data-sword="vergil">
            <Image
              src={swordVergil}
              alt=""
              width={137}
              height={1345}
              sizes="(min-width: 1920px) 50px, (min-width: 1440px) 48px, 40px"
            />
          </Sword>
          <Emblem data-emblem>
            <Image src={emblem} alt="" fill sizes="96px" />
          </Emblem>
        </HeroFrame>
      </HeroBand>
      <HeroThemeMotion />
      <HeroOpening />
      <HeroModelArtwork />
    </HeroSection>
  );
}
