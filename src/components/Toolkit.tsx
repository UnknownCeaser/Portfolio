import Image from "next/image";
import CollageCard from "./CollageCard";
import Reveal from "./Reveal";

const tools = [
  {
    label: "01. ENGINE",
    name: "React & Next.js",
    rotate: -3,
    bg: "bg-white",
    border: "border border-outline-variant",
    iconWrap: "overflow-hidden rounded bg-surface-variant/50",
    content: (
      <Image
        alt="A stylized, watercolor-texture icon of the React logo in muted sky blues and soft greens."
        className="h-24 w-24 opacity-60"
        height={96}
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCUSsBrIflxzFs-MN3ekue_TqU-94fud4WtYLEb67IlDr15LkdiIxX3dWb94Yb9RXL3hiVqhwVH2HE2A6nNB1OvA7_6Pqv2Gpd_ltfuclQhFuZh5dMumIBp6sievZGSdNTeIs06Y9-1NN0iGzBNKzycw7JnEt5s27QUxrOpON5hQK9Fv69h6yuzTOw8tqoLCVihNQup87YF7SKyXSOE5WZcyxg9NhFw3iP-bxp39Th8gJdAbQ8RLI9uPZY890skQmLJ_415I1SzasI"
        width={96}
      />
    ),
  },
  {
    label: "02. BRUSH",
    name: "Tailwind CSS",
    rotate: 4,
    bg: "bg-surface",
    border: "border-2 border-dashed border-outline-variant",
    iconWrap: "",
    content: (
      <span className="material-symbols-outlined text-6xl text-secondary opacity-40">
        format_paint
      </span>
    ),
  },
  {
    label: "03. LOGIC",
    name: "TypeScript",
    rotate: -2,
    bg: "bg-primary-container",
    border: "border border-primary/20",
    iconWrap: "rounded bg-white/20",
    content: <span className="material-symbols-outlined text-6xl text-primary">terminal</span>,
    labelClass: "text-on-primary-fixed-variant",
    nameClass: "text-on-primary-container",
  },
  {
    label: "04. VISION",
    name: "Figma & Adobe",
    rotate: 6,
    bg: "bg-surface-container-highest",
    border: "border border-outline-variant",
    iconWrap: "overflow-hidden rounded bg-surface",
    content: (
      <Image
        alt="A vintage glass inkwell filled with golden ink, symbolizing creativity and the transition between design and code."
        className="h-full w-full object-cover"
        height={160}
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCI00z6BDPgnpd-Tp1j443QJohnpJ8RZDF9NnqKnMKz0W6w3Xc8uHmo1NO0YLiX9OhNqZ4VTH5ejidvTPjctMeQlJYnnXzzzHVOQBE_FkshD3gQsBvGkyzzgmqZbBNI13mc3hUJC2q3rnIEpQv9aknpZM7tuUwZsnYnsKnNQlU1LvBlEZQRxsqSwzugxbaijBIEhD5ojtyAm4qH3ZZcnR-sEV7uzvoApsIhzvuGf27514WVcFiZ29K2cRGdSJ0Psk2Kdp2LJUNE8ns"
        width={192}
      />
    ),
  },
];

export default function Toolkit() {
  return (
    <section className="relative z-10 overflow-hidden py-32">
      <div className="mx-auto max-w-[1120px] px-margin-desktop">
        <Reveal className="mx-auto mb-24 max-w-xl rounded-[2rem] bg-surface/70 px-8 py-8 text-center backdrop-blur-xl">
          <h2 className="mb-4 font-serif text-display-lg font-bold tracking-tight text-on-surface">
            My Toolkit
          </h2>
          <p className="mx-auto max-w-xl font-sans text-body-lg text-on-surface-variant">
            The digital pens and paper I use to bring ideas to life.
          </p>
        </Reveal>

        <div className="relative flex min-h-[400px] w-full flex-wrap items-center justify-center gap-12 rounded-[4rem] border-8 border-surface-container bg-surface-dim/55 p-12 shadow-inner backdrop-blur-md">
          {tools.map((tool, i) => (
            <Reveal delay={i * 0.1} key={tool.name}>
              <CollageCard
                className={`flex h-64 w-48 flex-col justify-between p-4 shadow-lg ${tool.bg} ${tool.border}`}
                rotation={tool.rotate}
              >
                <div className={`flex h-40 w-full items-center justify-center ${tool.iconWrap}`}>
                  {tool.content}
                </div>
                <div>
                  <p className={`font-sans text-label-sm ${tool.labelClass ?? "text-on-surface-variant"}`}>
                    {tool.label}
                  </p>
                  <h4 className={`font-serif text-sm ${tool.nameClass ?? "text-on-surface"}`}>
                    {tool.name}
                  </h4>
                </div>
              </CollageCard>
            </Reveal>
          ))}

          <div className="pointer-events-none absolute bottom-8 right-20 h-32 w-32 opacity-10">
            <div className="h-full w-full rounded-full border-4 border-primary-fixed" />
          </div>
        </div>
      </div>
    </section>
  );
}
