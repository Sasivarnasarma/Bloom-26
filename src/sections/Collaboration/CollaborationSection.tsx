import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, Heart } from "lucide-react";
import { Section, SectionIntro } from "../../components/common/Section";
import { Reveal } from "../../components/animations/Reveal";
import { Button, AnchorButton } from "../../components/common/Button";
import { ImageWithPlaceholder } from "../../components/common/ImageWithPlaceholder";
import {
  collaborationIntro,
  aboutRotaract,
  collaborationImpact,
  rotaractActivities,
  rotaractTeam,
} from "../../data/collaboration";
import { buildWhatsAppLink } from "../../utils/links";
import { collaborationCta, whatsappNumber } from "../../data/site";

export function CollaborationSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", loop: true });
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!emblaApi || isPaused) return;
    const interval = window.setInterval(() => {
      emblaApi.scrollNext();
    }, 2500);
    return () => window.clearInterval(interval);
  }, [emblaApi, isPaused]);

  const collaborationLink = buildWhatsAppLink(whatsappNumber, collaborationCta.message);

  return (
    <Section id="collaboration" className="bg-bloom-mint/30">
      <SectionIntro intro={collaborationIntro} align="center" />

      {/* About Block */}
      <Reveal className="mb-20">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-white shadow-[0_18px_60px_rgba(25,33,31,0.06)] border border-bloom-ink/5">
          {/* Subtle watermark in background */}
          <div className="absolute -right-20 -top-20 opacity-[0.03] pointer-events-none">
            <img src={aboutRotaract.logo} alt="" className="w-[500px] h-[500px] object-contain mix-blend-multiply" />
          </div>
          
          <div className="relative flex flex-col lg:flex-row items-center gap-12 p-8 sm:p-12 lg:p-16">
            <div className="lg:w-1/3 flex justify-center">
              <img 
                src={aboutRotaract.logo} 
                alt="Rotaract Logo" 
                className="w-48 sm:w-64 h-auto object-contain mix-blend-multiply transition-transform duration-500 hover:scale-105" 
              />
            </div>
            
            <div className="lg:w-2/3">
              <h3 className="mb-6 font-display text-3xl sm:text-4xl font-black text-bloom-ink">
                {aboutRotaract.title}
              </h3>
              <p className="mb-8 text-lg leading-8 text-bloom-ink/70">
                {aboutRotaract.description}
              </p>
              
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="rounded-2xl bg-bloom-cream/60 p-6 border border-bloom-ink/5 hover:bg-bloom-cream transition duration-300">
                  <h4 className="font-bold text-bloom-forest mb-3 flex items-center gap-2">
                    Our Vision
                  </h4>
                  <p className="text-sm leading-6 text-bloom-ink/70">
                    {aboutRotaract.vision}
                  </p>
                </div>
                <div className="rounded-2xl bg-bloom-cream/60 p-6 border border-bloom-ink/5 hover:bg-bloom-cream transition duration-300">
                  <h4 className="font-bold text-bloom-forest mb-3 flex items-center gap-2">
                    Our Mission
                  </h4>
                  <p className="text-sm leading-6 text-bloom-ink/70">
                    {aboutRotaract.mission}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Impact Block */}
      <Reveal className="mb-20">
        <div className="text-center mb-10">
          <h3 className="font-display text-3xl font-black text-bloom-ink">Stronger Together</h3>
          <p className="mt-4 text-lg text-bloom-ink/70 max-w-2xl mx-auto">
            By bringing together the strengths of Bloom &apos;26 and the Rotaract Club, this official collaboration expands our ability to create meaningful and lasting change.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {collaborationImpact.map((impact, i) => {
            const Icon = impact.icon;
            return (
              <Reveal key={impact.title} delay={i * 0.1}>
                <div className="flex h-full flex-col items-center text-center rounded-[1.75rem] bg-white p-8 shadow-[0_18px_60px_rgba(25,33,31,0.06)] hover:-translate-y-1 transition duration-300 border border-bloom-ink/5">
                  <div className="mb-5 grid size-14 place-items-center rounded-2xl bg-bloom-gold/20 text-bloom-forest">
                    <Icon className="size-7" />
                  </div>
                  <h4 className="font-display text-xl font-bold text-bloom-ink">
                    {impact.title}
                  </h4>
                  <p className="mt-3 text-sm leading-6 text-bloom-ink/70">
                    {impact.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Reveal>

      {/* Activities Block */}
      <Reveal className="mb-20">
        <div className="text-center mb-10">
          <h3 className="font-display text-3xl font-black text-bloom-ink">Impact in Action</h3>
          <p className="mt-4 text-lg text-bloom-ink/70 max-w-2xl mx-auto">
            Explore some of the community outreach and youth development activities driven by Rotaract.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-2 max-w-5xl mx-auto">
          {rotaractActivities.map((activity, index) => (
            <Reveal key={activity.id} delay={index * 0.1}>
              <div className="flex h-full flex-col overflow-hidden rounded-[2.5rem] bg-white border border-bloom-ink/5 shadow-[0_12px_45px_rgba(25,33,31,0.06)] hover:-translate-y-1.5 transition duration-300">
                <div className="relative block w-full p-0 border-none aspect-video overflow-hidden bg-bloom-cream">
                  <ImageWithPlaceholder
                    src={activity.coverImage}
                    alt={activity.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  />
                  <span className="absolute left-6 top-6 rounded-full bg-bloom-ink px-4 py-1.5 text-xs font-black uppercase tracking-wider text-bloom-gold">
                    {activity.period}
                  </span>
                </div>
                <div className="flex grow flex-col p-8">
                  <h3 className="font-display text-3xl font-black text-bloom-ink">{activity.title}</h3>
                  <p className="mt-3 grow text-base leading-7 text-bloom-ink/70">
                    {activity.description}
                  </p>
                  <div className="mt-6 grid grid-cols-3 gap-2 border-t border-bloom-ink/5 pt-6 text-center">
                    {activity.stats.map((stat) => (
                      <div key={stat.label}>
                        <p className="font-display text-xl font-black text-bloom-gold sm:text-2xl">
                          {stat.value}
                        </p>
                        <p className="mt-1 text-xs font-bold uppercase tracking-wider text-bloom-ink/54">
                          {stat.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Reveal>

      {/* Team Block */}
      <Reveal className="mb-20">
        <div className="text-center mb-10">
          <h3 className="font-display text-3xl font-black text-bloom-ink">Meet the Rotaract Team</h3>
          <p className="mt-4 text-lg text-bloom-ink/70 max-w-2xl mx-auto">
            The dedicated volunteers representing the Rotaract Club in our collaboration.
          </p>
        </div>
        <div
          className="overflow-hidden"
          ref={emblaRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
        >
          <div className="-ml-5 flex">
            {rotaractTeam.map((member) => (
              <div
                key={member.name}
                className="min-w-0 flex-[0_0_86%] pl-5 sm:flex-[0_0_48%] lg:flex-[0_0_25%]"
              >
                <article className="team-profile-card group relative h-[380px] overflow-hidden rounded-[1.75rem] text-white transition duration-300 hover:-translate-y-1 shadow-sm">
                  <ImageWithPlaceholder
                    src={member.photo}
                    alt={member.name}
                    className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,10,18,0.04)_0%,rgba(0,10,18,0.08)_42%,rgba(0,10,18,0.82)_100%)]" />
                  <div className="absolute inset-x-0 bottom-0 overflow-hidden p-5">
                    <div className="translate-y-4 transition duration-500 ease-out group-hover:translate-y-0">
                      <h3 className="font-display text-2xl font-black leading-tight drop-shadow">
                        {member.name}
                      </h3>
                      <p className="mt-1 text-sm font-black uppercase tracking-wide text-bloom-gold">
                        {member.position}
                      </p>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-8 flex items-center justify-center gap-3">
          <Button
            type="button"
            variant="secondary"
            className="size-12 px-0"
            onClick={() => emblaApi?.scrollPrev()}
          >
            <ArrowLeft className="size-5" />
          </Button>
          <Button
            type="button"
            variant="secondary"
            className="size-12 px-0"
            onClick={() => emblaApi?.scrollNext()}
          >
            <ArrowRight className="size-5" />
          </Button>
        </div>
      </Reveal>

      {/* CTA Block */}
      <Reveal>
        <div className="rounded-[2.5rem] bg-bloom-forest p-8 text-white sm:p-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="mb-4 grid size-12 place-items-center rounded-2xl bg-bloom-gold text-bloom-ink">
                <Heart className="size-6" />
              </div>
              <h3 className="font-display text-3xl font-black">Together we can transform rural healthcare.</h3>
              <p className="mt-3 leading-7 text-white/74">
                Support the official collaboration between Bloom &apos;26 and the Rotaract Club by becoming a donor today.
              </p>
            </div>
            <AnchorButton
              href={collaborationLink}
              target="_blank"
              rel="noreferrer"
              variant="secondary"
              className="border-white/25 bg-white text-bloom-ink hover:bg-bloom-gold"
            >
              {collaborationCta.label}
            </AnchorButton>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
