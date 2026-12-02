import { ArrowUpRight } from "lucide-react";
import type { Certification, Education as EducationItem, Language, Section } from "@/lib/content";
import { CertificateViewer, useCertificateViewer } from "./CertificateViewer";
import { SectionLabel } from "./SectionLabel";

/** Education, certifications and languages — the credential block of the CV. */
export function Credentials({
  education,
  certifications,
  languages,
  section,
  index,
}: {
  education: EducationItem[];
  certifications: Certification[];
  languages: Language[];
  section: Section;
  index: string;
}) {
  const schools = [...education].sort((a, b) => a.order - b.order);
  const certs = [...certifications].sort((a, b) => a.order - b.order);
  const langs = [...languages].sort((a, b) => a.order - b.order);
  const viewer = useCertificateViewer();

  return (
    <section id="education" className="scroll-mt-20 border-b border-border">
      <div className="wrap py-16 md:py-20">
        <SectionLabel index={index}>{section.eyebrow}</SectionLabel>
        <h2 className="display mt-3 text-5xl md:text-6xl">{section.title}</h2>

        <div className="mt-12 grid gap-x-14 gap-y-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <h3 className="label border-t border-border pt-4">Education</h3>
            <ol className="mt-5 space-y-6">
              {schools.map((item) => (
                <li key={item.school}>
                  <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-primary">
                    {item.period}
                  </p>
                  <h4 className="display mt-1.5 text-xl">{item.school}</h4>
                  <p className="mt-1 text-sm text-muted-foreground">{item.degree}</p>
                  {item.details ? (
                    <p className="mt-1.5 text-xs text-muted-foreground">{item.details}</p>
                  ) : null}
                </li>
              ))}
            </ol>
          </div>

          <div className="md:col-span-4">
            <h3 className="label border-t border-border pt-4">Certifications</h3>
            <ul className="mt-5 space-y-3">
              {certs.map((cert) => (
                <li key={cert.name} className="border-b border-border/60 last:border-0">
                  {cert.pdf ? (
                    <button
                      type="button"
                      onClick={() => viewer.open(cert)}
                      title={`View the ${cert.name} certificate (PDF)`}
                      className="group flex w-full items-baseline justify-between gap-4 py-2 text-left transition-colors hover:text-primary"
                    >
                      <span>
                        <span className="block text-sm underline decoration-border underline-offset-4 transition-colors group-hover:decoration-primary">
                          {cert.name}
                        </span>
                        <span className="block text-xs text-muted-foreground">{cert.issuer}</span>
                      </span>
                      <span className="flex shrink-0 items-baseline gap-2">
                        {cert.year ? <span className="label">{cert.year}</span> : null}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        <span className="sr-only">(opens the certificate in this page)</span>
                      </span>
                    </button>
                  ) : (
                    <div className="flex items-baseline justify-between gap-4 py-2">
                      <span>
                        <span className="block text-sm">{cert.name}</span>
                        <span className="block text-xs text-muted-foreground">{cert.issuer}</span>
                      </span>
                      {cert.year ? <span className="label shrink-0">{cert.year}</span> : null}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="label border-t border-border pt-4">Languages</h3>
            <ul className="mt-5 space-y-3">
              {langs.map((lang) => (
                <li
                  key={lang.name}
                  className="flex items-baseline justify-between gap-4 border-b border-border/60 py-2 last:border-0"
                >
                  <span className="text-sm">{lang.name}</span>
                  <span className="label shrink-0">{lang.level}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <CertificateViewer cert={viewer.active} onClose={viewer.close} />
    </section>
  );
}
