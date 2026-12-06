"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import Button from "@/app/components/ui/Button";
import Container from "@/app/components/ui/Container";
import Heading from "@/app/components/ui/Heading";
import Reveal from "@/app/components/ui/Reveal";
import Section from "@/app/components/ui/Section";
import Slider from "@/app/components/ui/Slider";

type HomeSliderSectionProps = {
    id: string;
    className: string;
    title: string;
    description: string;
    previousLabel: string;
    nextLabel: string;
    action: { href: string; label: string };
    children: ReactNode;
};

export default function HomeSliderSection({
    id,
    className,
    title,
    description,
    previousLabel,
    nextLabel,
    action,
    children,
}: HomeSliderSectionProps) {
    const trackRef = useRef<HTMLDivElement>(null);
    const [canGoBack, setCanGoBack] = useState(false);
    const [canGoForward, setCanGoForward] = useState(false);

    useEffect(() => {
        const track = trackRef.current;
        if (!track) return;

        const updateControls = () => {
            const { scrollLeft, scrollWidth, clientWidth } = track;
            setCanGoBack(scrollLeft > 2);
            setCanGoForward(scrollLeft + clientWidth < scrollWidth - 2);
        };

        const observer = new ResizeObserver(updateControls);
        observer.observe(track);
        if (track.firstElementChild) observer.observe(track.firstElementChild);
        const frame = requestAnimationFrame(updateControls);
        track.addEventListener("scroll", updateControls, { passive: true });

        return () => {
            cancelAnimationFrame(frame);
            observer.disconnect();
            track.removeEventListener("scroll", updateControls);
        };
    }, [children]);

    function scroll(direction: -1 | 1) {
        const track = trackRef.current;
        const card = track?.firstElementChild;
        if (!track || !card) return;

        const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
        const step = card.getBoundingClientRect().width + gap;
        track.scrollBy({ left: direction * step });
    }

    return (
        <section className={`home-section ${className}`}>
            <Container>
                <Section.Header>
                    <Reveal>
                        <Heading level="lg">{title}</Heading>
                    </Reveal>
                    <Reveal delay={80}>
                        <p className="type-body home-section__intro">{description}</p>
                    </Reveal>
                </Section.Header>
            </Container>

            <Reveal delay={120}>
                <Slider ref={trackRef} id={id} label={canGoBack || canGoForward ? title : undefined}>
                    {children}
                </Slider>
            </Reveal>

            <Container>
                <Reveal className="home-slider__footer" delay={180}>
                    <button
                        type="button"
                        className="home-slider__nav control-focus"
                        onClick={() => scroll(-1)}
                        disabled={!canGoBack}
                        aria-controls={id}
                        aria-label={previousLabel}
                    >
                        <ArrowLeft size={20} aria-hidden="true" />
                    </button>

                    <Button size="large" href={action.href}>{action.label}</Button>

                    <button
                        type="button"
                        className="home-slider__nav control-focus"
                        onClick={() => scroll(1)}
                        disabled={!canGoForward}
                        aria-controls={id}
                        aria-label={nextLabel}
                    >
                        <ArrowRight size={20} aria-hidden="true" />
                    </button>
                </Reveal>
            </Container>
        </section>
    );
}
