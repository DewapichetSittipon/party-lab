import type { Step } from "@/types/game";

type Props = {
  steps: Step[];
};

const SubStepItem = ({ text, note, warning }: { text: string; note: string; warning: string }) => (
  <li className="flex gap-3">
    <span
      className="mt-2 w-1.5 h-1.5 rounded-full bg-secondary-container shrink-0"
      style={{ boxShadow: "0 0 6px #00eefc99" }}
    />
    <div className="flex flex-col gap-1.5">
      <span className="font-body text-sm text-on-surface/80">{text}</span>
      {note && (
        <span className="inline-flex items-center gap-1 text-xs font-mono text-secondary-container/70 bg-secondary-container/5 border border-secondary-container/15 rounded px-2 py-0.5">
          {note}
        </span>
      )}
      {warning && (
        <span className="inline-flex items-center gap-1 text-xs font-mono text-primary/80 bg-primary/5 border border-primary/15 rounded px-2 py-0.5">
          ⚠ {warning}
        </span>
      )}
    </div>
  </li>
);

const StepItem = ({ step, index }: { step: Step; index: number }) => (
  <li className="group flex gap-4 rounded-lg p-3 -mx-3 hover:bg-surface-container/50 transition-colors duration-200">
    <span
      className="mt-0.5 font-mono text-sm font-bold text-secondary-container shrink-0 w-6 text-right transition-all duration-200 group-hover:drop-shadow-[0_0_6px_#00eefc]"
    >
      {index + 1}.
    </span>
    <div className="flex flex-col gap-2 flex-1">
      <span className="font-body text-base text-on-surface">{step.text}</span>
      {step.note && (
        <span className="inline-flex items-center gap-1 text-xs font-mono text-secondary-container/70 bg-secondary-container/5 border border-secondary-container/15 rounded px-2 py-0.5 w-fit">
          {step.note}
        </span>
      )}
      {step.warning && (
        <span className="inline-flex items-center gap-1 text-xs font-mono text-primary/80 bg-primary/5 border border-primary/15 rounded px-2 py-0.5 w-fit">
          ⚠ {step.warning}
        </span>
      )}
      {step.subSteps.length > 0 && (
        <ul className="flex flex-col gap-3 mt-2 pl-3 border-l border-secondary-container/20">
          {step.subSteps.map((sub, i) => (
            <SubStepItem key={i} {...sub} />
          ))}
        </ul>
      )}
    </div>
  </li>
);

const RuleList = ({ steps }: Props) => (
  <ol className="flex flex-col gap-2">
    {steps.map((step, i) => (
      <StepItem key={i} step={step} index={i} />
    ))}
  </ol>
);

export default RuleList;
