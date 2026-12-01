import { Floral } from "@/components/ui/Floral";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { Divider, SectionShell, SectionTitle } from "@/components/ui/SectionShell";
import { coupleNames, event } from "@/config/event";

export function Parents() {
  if (event.parents.length === 0) return null;

  return (
    <SectionShell tone="mist">
      <Reveal>
        <div className="relative mx-auto w-full max-w-sm">
          <div className="relative aspect-4/5 overflow-hidden rounded-sm shadow-xl">
            <Photo src={event.images.quote_2} alt={`${coupleNames} juntos`} sizes="(min-width: 640px) 384px, 90vw" />
          </div>
        </div>
      </Reveal>
      <Floral className="pointer-events-none absolute bottom-0 left-0 w-25 sm:w-48 rotate-270" />
      <Floral className="pointer-events-none absolute right-0 top-0 w-36 rotate-90 sm:w-48" />
      </SectionShell>
    /*<SectionShell tone="white" florals>
      <Reveal>
        <SectionTitle top="Nuestros padres" />
      </Reveal>
      <Divider />
      <div className="space-y-10">
        {event.parents.map((group, index) => (
          <Reveal key={group.title} delay={150 * (index + 1)}>
            <h3 className="font-script text-3xl text-plum">{group.title}</h3>
            <ul className="mt-3 space-y-1 text-xl">
              {group.names.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </SectionShell>*/
  );
}
