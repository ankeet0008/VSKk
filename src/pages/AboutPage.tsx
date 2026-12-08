import { CORE_VALUES, IMAGES, PageRoute, TIMELINE_MILESTONES } from '../data/schoolData';
import { ResilientImage } from '../components/ResilientImage';

interface AboutPageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <>
      {/* 1. ABOUT HERO */}
      <section className="relative w-full min-h-[480px] lg:min-h-[540px] flex items-end bg-scrim overflow-hidden">
        <ResilientImage
          src={IMAGES.aboutHeroCampus}
          alt="Sunlit veranda colonnade at Vivekananda Shikya Kendra in Kuruda"
          fallbackLabel="Vivekananda Shikya Kendra Veranda"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-scrim/55" aria-hidden="true" />
        <div className="relative z-10 max-w-7xl mx-auto w-full px-gutter-lg lg:px-gutter-xl py-section-md lg:py-section-lg">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <span className="font-label text-label-lg uppercase text-ivory">
              Our Story · Est. 1998
            </span>
            <h1 className="font-display text-display-xl-mobile md:text-display-xl text-ivory text-balance">
              Rooted in Kuruda, guided by <em className="italic font-normal">service</em>.
            </h1>
            <p className="font-body text-body-lg text-ivory max-w-prose text-pretty">
              For twenty-eight years, Vivekananda Shikya Kendra has served families across Bahanaga
              and Balasore with unhurried scholarship, moral steadiness, and care for every child.
            </p>
          </div>
        </div>
      </section>

      {/* 2. SWAMI VIVEKANANDA & WHY THE SCHOOL CARRIES HIS NAME */}
      <section className="py-section-md lg:py-section-lg border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-5 aspect-[3/4] overflow-hidden bg-surface-container">
            <ResilientImage
              src={IMAGES.aboutVivekananda}
              alt="Bust of Swami Vivekananda in the shaded courtyard garden at VSK"
              fallbackLabel="Swami Vivekananda"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-7 lg:pl-gutter-xl flex flex-col gap-gutter-lg">
            <span className="font-label text-label-lg uppercase text-on-surface-muted">
              Our Patron &amp; Ideal
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Why our school carries Swami Vivekananda’s name
            </h2>
            <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
              When village elders and educators in Kuruda founded this school in 1998, they sought
              a name that would remind every teacher and student of what education is truly for:
              not the mere accumulation of certificates, but the building of character,
              fearlessness, and compassionate service.
            </p>
            <p className="font-body text-body-md text-on-surface-muted max-w-prose text-pretty">
              Swami Vivekananda taught that education is the training by which the current and
              expression of will are brought under control and become fruitful. At VSK, this ideal
              lives in quiet daily habits—students greeting elders with warmth, tending to their
              classrooms, listening attentively, and helping classmates without hesitation.
            </p>
            <blockquote className="border-t border-b border-hairline py-gutter-lg font-display text-headline-sm text-on-surface italic">
              “We want that education by which character is formed, strength of mind is increased,
              the intellect is expanded, and by which one can stand on one’s own feet.”
            </blockquote>
          </div>
        </div>
      </section>

      {/* 3. VISION & MISSION SIDE BY SIDE */}
      <section className="py-section-md lg:py-section-lg bg-surface-container border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
          <div className="flex flex-col gap-gutter-md md:pr-gutter-xl md:border-r border-hairline">
            <span className="font-label text-label-lg uppercase text-on-surface-muted">
              01 · Vision
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Young citizens of clarity, courage, and quiet dignity
            </h2>
            <p className="font-body text-body-md text-on-surface-muted text-pretty">
              To nurture rural and semi-urban children of Bahanaga and Balasore into intellectually
              curious, morally grounded, and self-reliant individuals who carry the values of truth
              and service into every walk of life.
            </p>
          </div>

          <div className="flex flex-col gap-gutter-md md:pl-gutter-lg">
            <span className="font-label text-label-lg uppercase text-on-surface-muted">
              02 · Mission
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Holistic learning anchored in daily discipline
            </h2>
            <p className="font-body text-body-md text-on-surface-muted text-pretty">
              To deliver rigorous BSE Odisha academics from Nursery to Class X alongside morning
              yoga, Odia and English fluency, laboratory inquiry, and community service—within a
              calm, affordable, and welcoming campus.
            </p>
          </div>
        </div>
      </section>

      {/* 4. SCHOOL HISTORY TIMELINE SINCE 1998 */}
      <section className="py-section-md lg:py-section-lg border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-lg uppercase text-on-surface-muted">
                Our Journey
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                Nearly three decades in Kuruda
              </h2>
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                From two thatched classrooms and thirty-four children in 1998 to a full Nursery–X
                institution trusted by families across Balasore.
              </p>
            </div>
            <div className="aspect-[4/3] overflow-hidden bg-surface-container">
              <ResilientImage
                src={IMAGES.aboutHeritage}
                alt="Traditional brass school bell under the veranda eaves beside a banyan tree"
                fallbackLabel="Heritage School Bell"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-gutter-xl flex flex-col divide-y divide-hairline border-t border-b border-hairline">
            {TIMELINE_MILESTONES.map((milestone) => (
              <div
                key={milestone.year}
                className="py-gutter-lg grid grid-cols-1 sm:grid-cols-4 gap-gutter-sm"
              >
                <span className="font-display text-headline-md text-on-surface tabular-nums">
                  {milestone.year}
                </span>
                <div className="sm:col-span-3 flex flex-col gap-1">
                  <h3 className="font-headline text-headline-sm text-on-surface">
                    {milestone.title}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                    {milestone.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PRINCIPAL'S MESSAGE */}
      <section className="py-section-md lg:py-section-lg bg-surface-container border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg order-2 lg:order-1 lg:pr-gutter-xl">
            <span className="font-label text-label-lg uppercase text-on-surface-muted">
              Principal’s Message
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              “A child learns best in an atmosphere of trust, unhurried attention, and quiet order.”
            </h2>
            <p className="font-body text-body-md text-on-surface-muted max-w-prose text-pretty">
              Dear Parents and Well-Wishers, at Vivekananda Shikya Kendra we measure our work not
              merely by board marks—though our students consistently excel—but by the kind of
              human beings our children become. When a Class X student helps a Nursery child tie a
              shoelace, or when a graduate returns to Kuruda to mentor younger learners, we know our
              school is fulfilling its purpose.
            </p>
            <p className="font-body text-body-md text-on-surface-muted max-w-prose text-pretty">
              We welcome you to walk through our courtyard, meet our teachers, and experience the
              calm rhythm of a VSK morning for yourself.
            </p>
            <div className="pt-gutter-sm border-t border-hairline max-w-sm">
              <p className="font-headline text-headline-sm text-on-surface">
                Smt. Manorama Mishra
              </p>
              <p className="font-label text-label-md uppercase text-on-surface-muted mt-1">
                Principal · M.A., B.Ed. (22 Years at VSK)
              </p>
            </div>
          </div>
          <div className="lg:col-span-5 aspect-[3/4] overflow-hidden bg-surface order-1 lg:order-2">
            <ResilientImage
              src={IMAGES.aboutPrincipal}
              alt="Principal Smt. Manorama Mishra in the VSK library study"
              fallbackLabel="Smt. Manorama Mishra"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 6. CORE VALUES (NUMBERED LIST) */}
      <section className="py-section-md lg:py-section-lg border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl mb-section-sm">
            <span className="font-label text-label-lg uppercase text-on-surface-muted">
              What We Stand For
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Five Core Values
            </h2>
          </div>

          <div className="flex flex-col divide-y divide-hairline border-t border-b border-hairline">
            {CORE_VALUES.map((val) => (
              <div
                key={val.index}
                className="py-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-md items-baseline"
              >
                <span className="md:col-span-3 font-label text-label-lg uppercase text-on-surface-muted">
                  {val.index}
                </span>
                <h3 className="md:col-span-3 font-headline text-headline-sm text-on-surface">
                  {val.title}
                </h3>
                <p className="md:col-span-6 font-body text-body-md text-on-surface-muted text-pretty">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. MANAGING COMMITTEE & ACHIEVEMENTS */}
      <section className="py-section-md lg:py-section-lg border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          {/* Managing Committee / Trust */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg uppercase text-on-surface-muted">
                Governance
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                Managing Committee &amp; Trust
              </h2>
            </div>
            <div className="flex flex-col divide-y divide-hairline border-t border-b border-hairline">
              <div className="py-gutter-md flex flex-col gap-1">
                <span className="font-label text-label-md uppercase text-on-surface-muted">
                  President · Vivekananda Educational Trust
                </span>
                <p className="font-headline text-headline-sm text-on-surface">
                  Sri Harekrushna Jena
                </p>
                <p className="font-body text-body-sm text-on-surface-muted">
                  Retired Headmaster &amp; Founding Trustee, Kuruda
                </p>
              </div>
              <div className="py-gutter-md flex flex-col gap-1">
                <span className="font-label text-label-md uppercase text-on-surface-muted">
                  Secretary &amp; Correspondent
                </span>
                <p className="font-headline text-headline-sm text-on-surface">
                  Sri Pravat Kumar Rout
                </p>
                <p className="font-body text-body-sm text-on-surface-muted">
                  Community Advocate &amp; Campus Infrastructure Lead
                </p>
              </div>
              <div className="py-gutter-md flex flex-col gap-1">
                <span className="font-label text-label-md uppercase text-on-surface-muted">
                  Academic Advisor
                </span>
                <p className="font-headline text-headline-sm text-on-surface">
                  Dr. Niranjan Behera
                </p>
                <p className="font-body text-body-sm text-on-surface-muted">
                  Former Reader in Physics, Balasore
                </p>
              </div>
            </div>
          </div>

          {/* Achievements & Recognition */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg uppercase text-on-surface-muted">
                Milestones
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                Achievements &amp; Recognition
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
              <article className="bg-surface-container p-gutter-lg flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md uppercase text-on-surface-muted">
                  Board Results
                </span>
                <h3 className="font-headline text-headline-sm text-on-surface">
                  98.4% BSE Pass Rate
                </h3>
                <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                  Consistent first-division distinctions in Class X HSC examinations across the last
                  decade.
                </p>
              </article>
              <article className="bg-surface-container p-gutter-lg flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md uppercase text-on-surface-muted">
                  State Honours
                </span>
                <h3 className="font-headline text-headline-sm text-on-surface">
                  District Yoga &amp; Kho-Kho
                </h3>
                <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                  Multiple Balasore district-level podiums in youth yoga, athletics, and traditional
                  team sports.
                </p>
              </article>
              <article className="bg-surface-container p-gutter-lg flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md uppercase text-on-surface-muted">
                  Science &amp; Debate
                </span>
                <h3 className="font-headline text-headline-sm text-on-surface">
                  Block Science Exhibition
                </h3>
                <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                  First-place honours in Bahanaga Block Science &amp; Environmental Innovation Fairs
                  (2023, 2025).
                </p>
              </article>
              <article className="bg-surface-container p-gutter-lg flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md uppercase text-on-surface-muted">
                  Alumni Network
                </span>
                <h3 className="font-headline text-headline-sm text-on-surface">1,800+ Graduates</h3>
                <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                  Former students serving today as doctors, teachers, engineers, and civil servants
                  across Odisha.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CTA BAND ON CREAM */}
      <section className="py-section-md lg:py-section-lg bg-surface-container border-b border-hairline">
        <div className="max-w-4xl mx-auto px-gutter-lg lg:px-gutter-xl text-center flex flex-col items-center gap-gutter-lg">
          <span className="font-label text-label-lg uppercase text-on-surface-muted">
            CONSIDERING ADMISSION?
          </span>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            Begin a conversation about your child’s future.
          </h2>
          <div className="pt-gutter-xs">
            <a
              href="#enquire"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('about', 'enquire');
              }}
              className="inline-flex items-center justify-center border border-charcoal bg-transparent text-charcoal px-gutter-xl py-gutter-md rounded-none uppercase transition-colors duration-200 hover:bg-charcoal hover:text-ivory focus-visible:outline focus-visible:outline-2 focus-visible:outline-charcoal"
            >
              <span className="font-label text-label-lg uppercase">Begin Your Journey</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
