import { studentServiceIcons } from "@/lib/icons";

export default function StepsTimeline({ steps }: { steps: string[] }) {
  return (
    <ol className="relative space-y-4 pl-10">
      <span className="absolute left-[15px] top-2 h-[calc(100%-1rem)] w-0.5 bg-sun-deep" />
      {steps.map((s, i) => {
        const Icon = studentServiceIcons[i];
        return (
          <li key={s} data-reveal="" className="group relative rounded-[24px] bg-white p-6 ring-1 ring-line transition-transform duration-500 hover:-translate-y-1">
            <span className="absolute -left-10 top-6 inline-flex size-8 items-center justify-center rounded-full bg-paper font-display text-xs font-bold ring-2 ring-sun-deep transition-colors duration-300 group-hover:bg-sun">
              {i + 1}
            </span>
            <div className="flex items-center gap-4">
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-2xl bg-leaf/12 text-leaf">
                <Icon className="size-5" />
              </span>
              <h3 className="text-xl font-bold">{s}</h3>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
