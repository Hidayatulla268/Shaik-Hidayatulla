import { EXPERIENCE_TIMELINE } from '../data/projects';
import { PROJECTS_PRESENTER_MEDIA } from '../data/presenterMedia';
import { PresenterMedia } from './PresenterMedia';

export function AboutSection() {
  return (
    <section id="about" className="relative overflow-hidden bg-[#0F172A] py-24 md:py-28">
      <div className="mx-auto max-w-[1320px] px-6 md:px-14">
        <div className="mb-14 h-px w-full bg-[#334155]" />

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Calm Seamless Portrait blended into Midnight Navy #0F172A */}
          <div className="relative mx-auto w-full max-w-[420px] lg:col-span-5 lg:max-w-none">
            <div className="relative aspect-[9/13] w-full overflow-hidden bg-[#0F172A]">
              <PresenterMedia
                media={{
                  poster: PROJECTS_PRESENTER_MEDIA.poster,
                  idleVideo: PROJECTS_PRESENTER_MEDIA.idleVideo,
                }}
                state="idle"
                alt="Shaik Hidayatulla studio portrait"
                fitClass="object-cover"
                objectPositionClass="object-top"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(ellipse 62% 76% at 50% 44%, transparent 32%, #0F172A 96%)',
                }}
              />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[28%]"
                style={{
                  background: 'linear-gradient(to top, #0F172A 6%, transparent 100%)',
                }}
              />
            </div>
          </div>

          {/* Executive About & Timeline */}
          <div className="lg:col-span-7">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[1px] w-7 bg-[#D4AF37]" />
              <span className="font-kicker text-[11px]">About &amp; Journey</span>
            </div>

            <h2 className="font-editorial text-[clamp(2.2rem,4.2vw,3.4rem)] font-bold leading-[1.06] text-[#FFFFFF]">
              Engineering with{' '}
              <span className="font-editorial-italic text-[#D4AF37]">Distinction</span>
            </h2>

            <p className="mt-5 max-w-[580px] text-[15.5px] leading-[1.65] text-[#CBD5E1]">
              I’m a Computer Science student at{' '}
              <span className="font-medium text-[#FFFFFF]">
                Vasireddy Venkatadri International Technological University (VVITU)
              </span>{' '}
              in Andhra Pradesh. I take ambitious ideas from initial architecture to deployed, dependable software — blending engineering discipline with applied intelligence.
            </p>

            {/* Timeline Container */}
            <div className="mt-9 rounded-lg border border-[#334155] bg-[#1E293B] p-7">
              <p className="font-kicker mb-6 text-[10.5px]">Career &amp; Build Timeline</p>
              <ol className="divide-y divide-[#334155]">
                {EXPERIENCE_TIMELINE.map((item, i) => (
                  <li key={i} className="grid grid-cols-1 gap-2 py-4 first:pt-0 last:pb-0 sm:grid-cols-12 sm:gap-5">
                    <span className="font-kicker text-[10.5px] sm:col-span-4 sm:pt-0.5">
                      {item.period}
                    </span>
                    <div className="sm:col-span-8">
                      <h3 className="font-editorial text-[18px] font-semibold text-[#FFFFFF]">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-[11.5px] font-medium uppercase tracking-[0.1em] text-[#CBD5E1]/75">
                        {item.org}
                      </p>
                      <p className="mt-1.5 text-[14px] leading-[1.65] text-[#CBD5E1]">
                        {item.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
