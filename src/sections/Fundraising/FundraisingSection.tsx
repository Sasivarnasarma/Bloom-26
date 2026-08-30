import { useEffect, useRef, useState } from "react";
import { HandHeart, Heart, Plus } from "lucide-react";
import { fundraising } from "../../data/content";
import { donorCta, whatsappNumber } from "../../data/site";
import { ProgressMeter } from "../../components/fundraising/ProgressMeter";
import { Section, SectionIntro } from "../../components/common/Section";
import { Reveal } from "../../components/animations/Reveal";
import { AnchorButton } from "../../components/common/Button";
import { buildWhatsAppLink } from "../../utils/links";
import { Donor, donorsList } from "../../data/donors";

interface MarqueeRowProps {
  items: Donor[];
  reverse?: boolean;
  isHovered: boolean;
}

function MarqueeRow({ items, reverse = false, isHovered }: MarqueeRowProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInteracting = useRef(false);
  const isMouseDown = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);
  const interactionTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Duplicate items 6 times to ensure plenty of scrollable track for infinite loop
  const duplicatedItems = Array.from({ length: 6 }).flatMap(() => items);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // Set initial scroll position to the middle to allow seamless reverse/forward scrolling
    el.scrollLeft = el.scrollWidth / 3;

    let frameId: number;

    const tick = () => {
      if (!isInteracting.current && el) {
        const speed = isHovered ? 0.15 : 0.55; // Decelerates 3x slower when hovered

        if (reverse) {
          el.scrollLeft -= speed;
          // Loop check
          if (el.scrollLeft <= el.scrollWidth / 6) {
            el.scrollLeft = el.scrollWidth * (3 / 6);
          }
        } else {
          el.scrollLeft += speed;
          // Loop check
          if (el.scrollLeft >= el.scrollWidth * (4 / 6)) {
            el.scrollLeft = el.scrollWidth * (2 / 6);
          }
        }
      }
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameId);
      if (interactionTimeout.current) clearTimeout(interactionTimeout.current);
    };
  }, [reverse, isHovered]);

  const handleInteractionStart = () => {
    isInteracting.current = true;
    if (interactionTimeout.current) clearTimeout(interactionTimeout.current);
  };

  const handleInteractionEnd = () => {
    interactionTimeout.current = setTimeout(() => {
      isInteracting.current = false;
    }, 1500);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    handleInteractionStart();
    isMouseDown.current = true;
    startX.current = e.pageX - (containerRef.current?.offsetLeft || 0);
    scrollLeft.current = containerRef.current?.scrollLeft || 0;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isMouseDown.current || !containerRef.current) return;
    e.preventDefault();
    const x = e.pageX - containerRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.5;
    containerRef.current.scrollLeft = scrollLeft.current - walk;
  };

  const handleMouseUp = () => {
    isMouseDown.current = false;
    handleInteractionEnd();
  };

  return (
    <div
      ref={containerRef}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchStart={handleInteractionStart}
      onTouchEnd={handleInteractionEnd}
      className="flex overflow-x-auto gap-4 whitespace-nowrap scrollbar-none py-2 select-none active:cursor-grabbing cursor-grab"
      style={{ WebkitOverflowScrolling: "touch" }}
    >
      {duplicatedItems.map((donor, idx) => (
        <div
          key={`${donor.name}-${idx}`}
          className="inline-flex items-center gap-1.5 rounded-full border border-bloom-gold bg-bloom-gold/10 px-5 py-2 text-sm shadow-xs transition duration-200"
        >
          <Heart className="size-3.5 text-bloom-amber fill-bloom-amber animate-pulse" />
          <span className="font-bold text-bloom-ink">{donor.name}</span>
        </div>
      ))}
    </div>
  );
}

export function FundraisingSection() {
  const donorLink = buildWhatsAppLink(whatsappNumber, donorCta.message);
  const [isHovered, setIsHovered] = useState(false);

  // Split donor list into two rows for staggered scrolling
  const midPoint = Math.ceil(donorsList.length / 2);
  const row1Items = donorsList.slice(0, midPoint);
  const row2Items = donorsList.slice(midPoint);

  return (
    <Section id="fundraising" className="bg-bloom-cream">
      <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <SectionIntro intro={fundraising.intro} className="mb-7" />
          <p className="mb-7 text-lg font-bold leading-8 text-bloom-ink/70">
            {fundraising.description}
          </p>
          <AnchorButton
            href={donorLink}
            target="_blank"
            rel="noreferrer"
            icon={HandHeart}
            className="bg-bloom-gold text-bloom-ink shadow-[0_18px_42px_rgba(25,210,31,0.24)] hover:bg-bloom-ink hover:text-white"
          >
            {donorCta.label}
          </AnchorButton>
        </div>
        <Reveal direction="scale">
          <ProgressMeter
            raised={fundraising.raised}
            goal={fundraising.goal}
            currency={fundraising.currency}
          />
        </Reveal>
      </div>

      {/* Donor Staggered Marquee Ticker */}
      <Reveal delay={0.2} className="mt-16 border-t border-bloom-ink/10 pt-10">
        <p className="text-center text-sm font-black uppercase tracking-widest text-bloom-ink/50 mb-8">
          Heartfelt Thanks to Our Supporters
        </p>

        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchStart={() => setIsHovered(true)}
          onTouchEnd={() => setIsHovered(false)}
          className="donor-marquee-container relative w-full overflow-hidden bg-white py-8 rounded-3xl shadow-[0_18px_50px_rgba(25,33,31,0.04)] border border-bloom-ink/5 flex flex-col gap-5"
        >
          {/* Edge fade gradient masks */}
          <div className="absolute inset-y-0 left-0 w-24 bg-[linear-gradient(90deg,white,transparent)] z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-24 bg-[linear-gradient(-90deg,white,transparent)] z-10 pointer-events-none" />

          {/* Row 1: Right to Left */}
          <MarqueeRow items={row1Items} isHovered={isHovered} />

          {/* Row 2: Left to Right (Reverse) */}
          <MarqueeRow items={row2Items} reverse={true} isHovered={isHovered} />

          {/* Centered CTA Badge at the bottom of the card */}
          <div className="mt-4 flex justify-center z-20">
            <a
              href={donorLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-bloom-leaf/60 bg-white px-5 py-2 text-sm shadow-xs hover:bg-bloom-mint/30 hover:border-solid hover:scale-[1.02] transition duration-200 cursor-pointer font-bold text-bloom-forest"
            >
              <Plus className="size-3.5 animate-pulse" />
              <span>Become a Donor</span>
            </a>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
