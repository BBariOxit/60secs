import RainOfTrash from "@/components/RainOfTrash";

const cornerAccentClasses = [
  "left-5 top-5 border-l border-t",
  "right-5 top-5 border-r border-t",
  "bottom-5 left-5 border-b border-l",
  "bottom-5 right-5 border-b border-r",
];

export default function TrashRainStage() {
  return (
    <div className="relative hidden min-h-[532px] lg:block">
      <div className="absolute inset-x-4 bottom-[-12px] h-8 rounded-[50%] bg-black/55 blur-xl" />
      <div className="absolute inset-0 rounded-md border border-[#5f5648]/50 bg-[#100f0d] shadow-[0_24px_60px_rgba(0,0,0,0.58),inset_0_1px_0_rgba(255,255,255,0.08)]" />
      <div className="absolute inset-[5px] rounded border border-black/80 bg-[#24211c] p-[7px] shadow-[inset_0_0_0_1px_rgba(184,137,33,0.14),inset_0_18px_20px_rgba(255,255,255,0.035)]">
        <div className="relative h-full min-h-[508px] overflow-hidden rounded-[3px] border border-[#776d5a]/45 bg-[#121510] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.035),inset_0_0_60px_rgba(0,0,0,0.78)]">
          <div className="absolute inset-x-0 top-0 z-[3] h-14 bg-[linear-gradient(180deg,rgba(244,239,228,0.075),transparent)]" />
          <div className="absolute inset-0 z-[1] bg-[linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(0deg,rgba(255,255,255,0.018)_1px,transparent_1px)] bg-[size:52px_52px] opacity-70" />
          <div className="absolute inset-0 z-[2] bg-[radial-gradient(circle_at_48%_40%,rgba(184,137,33,0.16),transparent_32%),radial-gradient(circle_at_78%_30%,rgba(110,231,183,0.07),transparent_26%),radial-gradient(circle_at_50%_48%,transparent_42%,rgba(0,0,0,0.84)_100%)]" />
          <div className="absolute inset-0 z-[3] bg-[linear-gradient(180deg,transparent_0,rgba(0,0,0,0.14)_50%,transparent_100%)] bg-[size:100%_7px] opacity-55" />
          <div className="absolute inset-x-5 top-5 z-[4] h-px bg-[linear-gradient(90deg,transparent,rgba(214,197,158,0.5),transparent)]" />
          <div className="absolute inset-x-6 bottom-5 z-[4] h-px bg-[linear-gradient(90deg,transparent,rgba(0,0,0,0.7),transparent)]" />
          <div className="absolute inset-y-6 left-5 z-[4] w-px bg-[linear-gradient(180deg,transparent,rgba(214,197,158,0.32),transparent)]" />
          <div className="absolute inset-y-6 right-5 z-[4] w-px bg-[linear-gradient(180deg,transparent,rgba(214,197,158,0.18),transparent)]" />
          {cornerAccentClasses.map((position) => (
            <span
              key={position}
              className={`absolute z-[5] size-10 border-[#b88921]/45 ${position}`}
            />
          ))}
          <RainOfTrash />
        </div>
      </div>
    </div>
  );
}
