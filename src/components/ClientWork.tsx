import Image from "next/image";
import Reveal from "./Reveal";

type ClientProject = {
  name: string;
  image: string;
  url: string;
};

// Placeholder client work — swap in real names, screenshots, and links.
const clientProjects: ClientProject[] = [
  {
    name: "Meadow Homestead Co.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAYYDgau3wcW8qE4mtVpNXWstblRvSYm2aXZb9n8kWIcIT3H_meLbSKvnWBive1JQ3v8DBJCe0dPulXYIbJJzF0l-e8qEmoifXlhwP3h8i2mzfN-MNuAayWTLo6kGzowWuzmFYivUUSF7IK_irhYomeo4O6QHDHNCDgEY-YQtB8_c5YnITgsDq73k8OeQqGgPT3J1eDtcNcCz-2f5E6iNN0SYCjxp5v1prMN_wJb9Ah09VurQS86Py-wyWJzwT1-6mglRM0j5GvF_M",
    url: "#",
  },
  {
    name: "Paper & Pine Studio",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA8j2h0U32s-XklQW4CCCworQFfNHdyVvzRgP52lu2cCx5iFS2kWcuuDffihnXmvQ1gadomMnvCv7OpRvbC7fKTK8Zt7cLDNoblDa_NJl38vjS70_vfR_AZpGI9itV7gPHCfhvKJg5BhwNxYGXVrXZyRlF5VdTg6sSxT7iVWu9q_ErKHSo0eC2ge0wCldy_1m4vHlyadQnHX6JrehDKyfjKSx1P20hUd5cchVZ82OFPO9Emq41GEjLM-ABJNqWedzLplmHMOU2s5zE",
    url: "#",
  },
  {
    name: "Golden Ink Letterpress",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCI00z6BDPgnpd-Tp1j443QJohnpJ8RZDF9NnqKnMKz0W6w3Xc8uHmo1NO0YLiX9OhNqZ4VTH5ejidvTPjctMeQlJYnnXzzzHVOQBE_FkshD3gQsBvGkyzzgmqZbBNI13mc3hUJC2q3rnIEpQv9aknpZM7tuUwZsnYnsKnNQlU1LvBlEZQRxsqSwzugxbaijBIEhD5ojtyAm4qH3ZZcnR-sEV7uzvoApsIhzvuGf27514WVcFiZ29K2cRGdSJ0Psk2Kdp2LJUNE8ns",
    url: "#",
  },
];

export default function ClientWork() {
  return (
    <section className="relative z-10">
      <div className="mx-auto max-w-[1120px] px-margin-desktop">
        <Reveal>
          <span className="mb-3 block font-sans text-label-sm font-semibold uppercase tracking-widest text-primary">
            Client Work
          </span>
          <h2 className="mb-4 font-serif text-display-lg font-bold tracking-tight text-on-surface">
            Projects built for others
          </h2>
          <p className="mb-16 max-w-2xl font-sans text-body-lg text-on-surface-variant">
            A few of the freelance and collaborative projects I&apos;ve shipped for clients.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {clientProjects.map((client, i) => (
            <Reveal delay={(i % 3) * 0.1} key={client.name}>
              <a
                className="group relative block aspect-square overflow-hidden rounded-2xl border border-outline-variant shadow-sm transition-all hover:shadow-xl"
                href={client.url}
              >
                <Image
                  alt={`Preview of the ${client.name} project`}
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  src={client.image}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-on-surface/80 via-on-surface/0 to-on-surface/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="absolute bottom-4 left-4 font-serif text-headline-md text-white opacity-0 drop-shadow-md transition-opacity duration-300 group-hover:opacity-100">
                  {client.name}
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
