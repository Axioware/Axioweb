import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { TeamMember } from "@/data/aboutCompany";
import { cn } from "@/lib/utils";

const profileLinkClass = "inline-flex min-h-10 items-center gap-1.5 rounded-sm font-semibold text-primary hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export default function TeamProfile({ member }: { member: TeamMember }) {
  const [photoFailed, setPhotoFailed] = useState(false);
  const photo = photoFailed ? undefined : member.photo;
  const credentials = [...member.credentials, ...member.certifications];
  const profiles = [
    { label: "LinkedIn", href: member.profiles.linkedin },
    { label: "Upwork", href: member.profiles.upwork },
  ];

  return (
    <article className={cn("grid items-center gap-6 sm:gap-9", photo && "md:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-12")}>
      {photo && (
        <img
          {...photo}
          loading="lazy"
          decoding="async"
          onError={() => setPhotoFailed(true)}
          className="aspect-[4/5] w-full max-w-64 rounded-2xl object-cover object-top sm:max-w-72"
        />
      )}
      <div className="max-w-2xl">
        <h3 className="font-display text-2xl font-bold text-primary-dark sm:text-3xl">{member.name}</h3>
        <p className="mt-1 font-medium text-teal-800">{member.role}</p>
        <p className="mt-4 leading-relaxed text-muted-foreground">{member.biography}</p>
        {credentials.length > 0 && (
          <ul className="mt-5 space-y-1.5 text-sm font-medium text-primary-dark">
            {credentials.map(({ title, image, url }) => (
              <li key={title} className="flex items-center gap-2">
                {image && (
                  <img
                    {...image}
                    loading="lazy"
                    onError={(event) => { event.currentTarget.hidden = true; }}
                    className="size-7 object-contain"
                  />
                )}
                {url ? (
                  <a href={url} target="_blank" rel="noreferrer" className={profileLinkClass}>
                    {title} <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : title}
              </li>
            ))}
          </ul>
        )}
        {profiles.some(({ href }) => Boolean(href)) && (
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1">
            {profiles.map(({ label, href }) => href && (
              <a key={label} href={href} target="_blank" rel="noreferrer" className={profileLinkClass}>
                {label} <ArrowUpRight className="size-3.5" aria-hidden="true" />
                <span className="sr-only"> profile (opens in a new tab)</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
