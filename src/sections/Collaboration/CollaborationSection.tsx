import { Heart } from "lucide-react";
import { Section, SectionIntro } from "../../components/common/Section";
import { Reveal } from "../../components/animations/Reveal";
import { AnchorButton } from "../../components/common/Button";
import { collaborationIntro, collaborationImpact } from "../../data/collaboration";
import { buildWhatsAppLink } from "../../utils/links";
import { collaborationCta, whatsappNumber } from "../../data/site";

export function CollaborationSection() {
  const collaborationLink = buildWhatsAppLink(whatsappNumber, collaborationCta.message);

  return (
    <Section id="collaboration" className="bg-bloom-mint/30">
      <SectionIntro intro={collaborationIntro} align="center" />

      {/* Collaborators Block */}
      <Reveal className="mb-20">
        <div className="grid gap-8 md:grid-cols-2 max-w-5xl mx-auto">
          {/* AIESEC in Colombo North */}
          <div className="relative overflow-hidden rounded-[2.5rem] bg-white p-8 sm:p-12 shadow-[0_18px_60px_rgba(25,33,31,0.06)] border border-bloom-ink/5 flex flex-col items-center justify-center text-center group hover:-translate-y-1 transition duration-300">
            <div className="h-32 flex items-center justify-center mb-6">
              <img
                src="/logos/aiesec/Blue-Logo.png"
                alt="AIESEC in Colombo North Logo"
                className="h-12 sm:h-14 w-auto object-contain transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <h3 className="font-display text-2xl font-black text-bloom-ink">
              AIESEC in Colombo North
            </h3>
            <p className="mt-4 text-sm leading-6 text-bloom-ink/70">
              Collaborating local committee driving student mobilization, resource sharing, and
              joint operational leadership to scale our campaign's community reach.
            </p>
          </div>

          {/* Rotaract Club of Colombo Mid Town */}
          <div className="relative overflow-hidden rounded-[2.5rem] bg-white p-8 sm:p-12 shadow-[0_18px_60px_rgba(25,33,31,0.06)] border border-bloom-ink/5 flex flex-col items-center justify-center text-center group hover:-translate-y-1 transition duration-300">
            <div className="h-32 flex items-center justify-center mb-6">
              <img
                src="/images/Rotaract_club/Rotaract Logos/WhatsApp Image 2026-07-30 at 19.06.45.jpeg"
                alt="Rotaract Club of Colombo Mid Town Logo"
                className="max-h-full max-w-full object-contain mix-blend-multiply scale-[1.7] transition-transform duration-500 group-hover:scale-[1.8]"
              />
            </div>
            <h3 className="font-display text-2xl font-black text-bloom-ink">
              Rotaract Club of Colombo Mid Town
            </h3>
            <p className="mt-4 text-sm leading-6 text-bloom-ink/70">
              Collaborating community partner club bringing on-ground volunteer networks, community
              service experience, and public outreach engagement.
            </p>
          </div>
        </div>
      </Reveal>

      {/* Title Partner Block */}
      <Reveal className="mb-20">
        <div id="title-partner-detail" className="max-w-2xl mx-auto text-center">
          <div className="inline-block rounded-full bg-bloom-gold px-6 py-2 text-xs font-black uppercase tracking-widest text-bloom-ink mb-6 shadow-sm">
            Official Title Partner
          </div>
          <a
            href="https://vannihope.org"
            target="_blank"
            rel="noreferrer"
            className="block overflow-hidden rounded-[2.5rem] bg-white p-8 sm:p-12 shadow-[0_18px_60px_rgba(25,33,31,0.06)] border border-bloom-ink/5 group hover:-translate-y-1 transition duration-300"
          >
            <div className="h-32 flex items-center justify-center mb-6">
              <img
                src="/logos/partners/vanni-hope.png"
                alt="Vanni Hope Logo"
                className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <p className="text-sm leading-6 text-bloom-ink/70">
              Vanni Hope is a charity working to empower vulnerable and impoverished communities
              across Sri Lanka. Since 2014, they have driven change through projects focused on
              education, health, community development, sustainable livelihoods, and women’s
              empowerment, encouraging self-sufficiency and long-term resilience.
            </p>
          </a>
        </div>
      </Reveal>

      {/* Impact Block */}
      <Reveal className="mb-20">
        <div className="text-center mb-10">
          <h3 className="font-display text-3xl font-black text-bloom-ink">Stronger Together</h3>
          <p className="mt-4 text-lg text-bloom-ink/70 max-w-2xl mx-auto">
            By combining forces across organizations, our official collaboration expands our ability
            to execute large-scale on-ground initiatives and secure critical healthcare resources.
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
                  <h4 className="font-display text-xl font-bold text-bloom-ink">{impact.title}</h4>
                  <p className="mt-3 text-sm leading-6 text-bloom-ink/70">{impact.description}</p>
                </div>
              </Reveal>
            );
          })}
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
              <h3 className="font-display text-3xl font-black">
                Together we can transform rural healthcare.
              </h3>
              <p className="mt-3 leading-7 text-white/74">
                Support the official collaboration between Bloom &apos;26, AIESEC, and Rotaract by
                becoming a donor today.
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
