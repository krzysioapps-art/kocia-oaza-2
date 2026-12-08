"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import Container from "@/app/components/ui/Container";
import Button from "@/app/components/ui/Button";
import Slider from "@/app/components/ui/Slider";

import FundraiserCard, { type FundraiserCardData } from "@/app/components/FundraiserCard";

export default function FundraisersSlider({
  fundraisers,
}: {
  fundraisers: FundraiserCardData[];
}) {
  const trackRef = useRef<HTMLDivElement>(null);

  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);

  const scroll = (dir: number) => {
    const el = trackRef.current;

    if (!el) return;

    const firstCard = el.children[0] as HTMLElement;

    if (!firstCard) return;

    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const cardWidth = firstCard.offsetWidth;

    el.scrollBy({
      left: dir * (cardWidth + gap),
      behavior: "smooth",
    });
  };

  const update = () => {
    const el = trackRef.current;

    if (!el) return;

    const {
      scrollLeft,
      scrollWidth,
      clientWidth,
    } = el;

    setCanLeft(scrollLeft > 0);

    setCanRight(
      scrollLeft + clientWidth <
        scrollWidth - 2
    );
  };

  useEffect(() => {
    const el = trackRef.current;

    if (!el) return;

    update();

    const observer = new ResizeObserver(update);

    observer.observe(el);

    el.addEventListener("scroll", update);

    window.addEventListener("resize", update);

    return () => {
      observer.disconnect();

      el.removeEventListener("scroll", update);

      window.removeEventListener("resize", update);
    };
  }, [fundraisers]);

  return (
    <div className="fundraisers-section">
      <Slider ref={trackRef}>
        {fundraisers.map((item) => (
          <FundraiserCard key={item.slug} fundraiser={item} className="home-slider-card" detailed />
        ))}
      </Slider>

      <Container>
        <div className="cats-section__footer">
          <button
            type="button"
            className="cats-section__nav"
            onClick={() => scroll(-1)}
            disabled={!canLeft}
            aria-label="Poprzednie zbiórki"
          >
            <ArrowLeft size={20} />
          </button>

          <Button
            variant="primary"
            href="https://www.ratujemyzwierzaki.pl/en/kociaoaza"
          >
            Zobacz wszystkie zbiórki
          </Button>

          <button
            type="button"
            className="cats-section__nav"
            onClick={() => scroll(1)}
            disabled={!canRight}
            aria-label="Następne zbiórki"
          >
            <ArrowRight size={20} />
          </button>
        </div>
      </Container>
    </div>
  );
}