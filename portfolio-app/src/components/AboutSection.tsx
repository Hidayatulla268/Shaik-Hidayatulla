import { EXPERIENCE_TIMELINE } from '../data/projects';
import { PROJECTS_PRESENTER_MEDIA } from '../data/presenterMedia';
import { PresenterMedia } from './PresenterMedia';

export function AboutSection() {
  return (
    <section id="about" className="relative overflow-hidden bg-[#0B0B0D] py-20 md:py-28">
      <div className="mx-auto max-w-[1320px] px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Seamlessly blended calm studio portrait (no border/box) */}
          <div className="relative mx-auto w-full max-w-[420px] lg:col-span-5 lg:max-w-none">
            <div className="relative aspect-[9/13] w-full overflow-hidden bg-[#0B0B0D]">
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
                    'radial-gradient(ellipse 62% 76% at 50% 44%, transparent 32%, #0B0B0D 96%)',
                }}
              />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[28%]"
                style={{
                  background: 'linear-gradient(to top, #0B0B0D 6%, transparent 100%)',
                }}
              />
            </div>
          </div>

          {/* About & Timeline Bento */}
          <div className="lg:col-span-7">
            <p className="font-code mb-3 text-[12px] text-[#B8292F]">// About &amp; Journey</p>
            <h2 className="font-heading text-[clamp(2.1rem,4.2vw,3.3rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#F5F5F7]">
              Engineering with Precision
            </h2>

            <p className="font-body mt-5 max-w-[580px] text-[15.5px] leading-[1.6] text-[#8E8E93]">
              I’m a Computer Science student at{' '}
              <span className="font-medium text-[#F5F5F7]">
                Vasireddy Venkatadri International Technological University (VVITU)
              </span>{' '}
              in Andhra Pradesh. I build complete, practical products from architecture to deployment — combining clean software design with applied AI.
            </p>

            {/* Timeline Container */}
            <div className="mt-8 rounded-lg border border-[#242429] bg-[#141418] p-6">
              <p className="font-code mb-5 text-[12px] text-[#B8292F]">Engineering Timeline</p>
              <ol className="divide-y divide-[#242429]">
                {EXPERIENCE_TIMELINE.map((item, i) => (
                  <li key={i} className="grid grid-cols-1 gap-2 py-4 first:pt-0 last:pb-0 sm:grid-cols-12 sm:gap-5">
                    <span className="font-code text-[12px] text-[#B8292F] sm:col-span-4">
                      {item.period}
                    </span>
                    <div className="sm:col-span-8">
                      <h3 className="font-heading text-[15px] font-semibold text-[#F5F5F7]">
                        {item.title}
                      </h3>
                      <p className="font-code mt-0.5 text-[12px] text-[#8E8E93]">{item.org}</p>
                      <p className="font-body mt-1.5 text-[13.5px] leading-[1.6] text-[#8E8E93]">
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
