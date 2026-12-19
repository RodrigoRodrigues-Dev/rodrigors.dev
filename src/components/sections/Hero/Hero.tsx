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

import emblem from "@/assets/images/hero/hero-emblem.webp";
import swordDante from "@/assets/images/hero/sword-dante.webp";
import swordVergil from "@/assets/images/hero/sword-vergil.webp";
import employmentMark from "@/assets/icons/employment-mark.svg";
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
import { HeroThemeMotion } from "./HeroThemeMotion";

type HeroProps = {
  profile: Profile;
  selection: ExperienceSelection;
  today: IsoDate;
  technologies: OpeningTechnology[];
  highlights: OpeningHighlight[];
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
}: HeroProps) {
  const experience = selection.experience;
  const availabilityText = availabilityLabel(profile.availability);
  const experienceLabel = summaryLabel(selection);
  const compactTechnologies = technologies.filter((item) => item.showInCompact);
  const showSummary = Boolean(experience) || highlights.length > 0;

  return (
    <HeroSection id="inicio" data-chapter="inicio" data-surface="dark">
      <HeroBand>
        <HeroFrame data-content-frame>
          <Title>{profile.professionalTitle}</Title>
          <Wordmark />
          <Name>{profile.displayName}</Name>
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
            {availabilityText ? (
              <Availability status={profile.availability}>
                {availabilityText}
              </Availability>
            ) : null}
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
          {technologies.length > 0 ? (
            <MobileTools data-tools>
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
            <Summary data-summary>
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
    </HeroSection>
  );
}
