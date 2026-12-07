/**
 * A walkthrough of the partner portal, shown on the page for that side of the
 * network. Shared so both sides get the same player behaviour.
 *
 * Deliberately not the hero treatment used elsewhere on the site: those videos
 * are silent autoplay loops used as texture, while these carry sound and are
 * watched on purpose. preload="metadata" keeps the file off the critical path,
 * since these pages carry real search traffic.
 */

interface DemoVideoSectionProps {
  title: string;
  description: string;
  src: string;
  poster: string;
  /** Spoken or shown in the video, for people who do not play it. */
  points: string[];
}

const DemoVideoSection = ({ title, description, src, poster, points }: DemoVideoSectionProps) => (
  <section className="py-20 md:py-28">
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
      <h2 className="mb-4 text-center text-3xl font-light tracking-tight text-foreground md:text-4xl">{title}</h2>
      <p className="mx-auto mb-10 max-w-3xl text-center text-lg font-light leading-relaxed text-muted-foreground">{description}</p>

      <div className="overflow-hidden rounded-xl border border-border bg-black shadow-soft">
        <video
          controls
          preload="metadata"
          poster={poster}
          playsInline
          className="block h-auto w-full"
        >
          <source src={src} type="video/mp4" />
          Your browser does not support embedded video.
        </video>
      </div>

      <ul className="mx-auto mt-8 grid max-w-3xl gap-3 sm:grid-cols-3">
        {points.map((point) => (
          <li key={point} className="border-t border-border pt-3 text-sm font-light leading-relaxed text-muted-foreground">
            {point}
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default DemoVideoSection;
