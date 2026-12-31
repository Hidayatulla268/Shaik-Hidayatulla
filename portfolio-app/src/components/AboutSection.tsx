import { EXPERIENCE_TIMELINE } from '../data/projects';
import { PROJECTS_PRESENTER_MEDIA } from '../data/presenterMedia';
import { PresenterMedia } from './PresenterMedia';

export function AboutSection() {
  return (
    <section id="about" className="relative overflow-hidden bg-[#090606] py-24 md:py-32">
      <div className="mx-auto max-w-[1320px] px-6 md:px-14">
        <div className="mb-14 h-px w-full bg-white/[0.08]" />

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* SEAMLESS INTEGRATED PORTRAIT — Zero box, zero border, melts directly into #090606 */}
          <div className="relative mx-auto w-full max-w-[440px] lg:col-span-5 lg:max-w-none">
            <div className="relative aspect-[9/13] w-full overflow-hidden bg-[#090606]">
              {/* Calm resting/breathing idle clip only — humble, composed, executive */}
              <PresenterMedia
                media={{
                  poster: PROJECTS_PRESENTER_MEDIA.poster,
                  idleVideo: PROJECTS_PRESENTER_MEDIA.idleVideo,
                }}
                state="idle"
                alt="Shaik Hidayatulla full-length studio portrait"
                fitClass="object-cover"
                objectPositionClass="object-top"
              />
              {/* Soft all-around feathered blend into #090606 */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(ellipse 62% 76% at 50% 44%, transparent 32%, #090606 96%)',
                }}
              />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[28%]"
                style={{
                  background: 'linear-gradient(to top, #090606 6%, transparent 100%)',
                }}
              />
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-[14%]"
                style={{
                  background: 'linear-gradient(to bottom, #090606 0%, transparent 100%)',
                }}
              />
            </div>
          </div>

          {/* Grounded About Story + Timeline */}
          <div className="lg:col-span-7">
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[#C2453F]">
              About &amp; Journey
            </p>
            <h2 className="font-grotesk text-[clamp(2.2rem,4.4vw,3.6rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-[#F4EFEA]">
              Engineering with{' '}
              <span className="font-accent text-[clamp(2.6rem,5vw,4.2rem)] font-normal text-[#C2453F]">
                purpose.
              </span>
            </h2>

            <p className="mt-6 max-w-[580px] text-[15.5px] leading-[1.82] text-[#B0A6A0]">
              I’m a Computer Science student at <strong className="font-medium text-[#F4EFEA]">Vasireddy Venkatadri International Technological University (VVITU)</strong> in Andhra Pradesh. I enjoy taking real-world problems from an initial sketch all the way to a deployed, well-tested product — focusing on clarity, speed, and genuine usefulness over hype.
            </p>

            <p className="mt-4 max-w-[580px] text-[15.5px] leading-[1.82] text-[#9F9590]">
              Whether it’s multimodal triage for emergency responders, cyber-crime forensics for national hackathons, explainable ML forecasting, or a quiet utility that saves students time on Google Meet, I aim to build software that feels calm and dependable to use.
            </p>

            {/* Clean Hairline Timeline */}
            <ol className="mt-12 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {EXPERIENCE_TIMELINE.map((item, i) => (
                <li key={i} className="grid grid-cols-1 gap-1.5 py-5 sm:grid-cols-12 sm:gap-6">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#C2453F] sm:col-span-3 sm:pt-0.5">
                    {item.period}
                  </span>
                  <div className="sm:col-span-9">
                    <h3 className="font-grotesk text-[15px] font-semibold text-[#F4EFEA]">
                      {item.title}
                    </h3>
                    <p className="font-mono text-[10px] text-[#6C635E]">{item.org}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#9F9590]">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
