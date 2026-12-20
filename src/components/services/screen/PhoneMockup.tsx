import { Check, Cpu } from "@/components/ui/icons";

export function PhoneMockup() {
  return (
    <div className="w-full max-w-[280px] bg-[#1a1c20] p-4 rounded-[40px] shadow-lg border-4 border-slate-700 relative overflow-hidden aspect-[9/18]">
      <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-20 h-5 bg-black rounded-full z-20 flex items-center justify-around px-2">
        <div className="w-2.5 h-2.5 bg-[#0d0d0f] rounded-full border border-slate-800" />
        <div className="w-1.5 h-1.5 bg-[#0b0c1b] rounded-full" />
      </div>
      <div className="w-full h-full bg-slate-900 rounded-[32px] flex flex-col justify-between p-4 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 bottom-0 bg-blue-600/5 pointer-events-none" />
        <div className="mt-8 space-y-1 z-10">
          <p className="text-[9px] text-blue-400 font-black tracking-widest uppercase">EPROM Calibration</p>
          <h3 className="text-white text-sm font-black uppercase tracking-tight">Active Matrix</h3>
        </div>
        <div className="my-auto relative flex items-center justify-center h-28">
          <div className="absolute inset-0 border border-blue-500/10 rounded-lg grid grid-cols-4 grid-rows-4">
            {Array.from({ length: 16 }, (_, cell) => (
              <div key={cell} className="border-r border-b border-blue-500/5" />
            ))}
          </div>
          <div className="absolute top-[40%] w-full h-0.5 bg-blue-500 shadow-[0_0_10px_#3b82f6] animate-pulse" />
          <div className="z-10 bg-slate-950/80 p-2.5 border border-blue-500/30 rounded-lg max-w-[180px]">
            <div className="flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-blue-500 animate-spin" />
              <span className="text-[9px] text-white font-black font-mono">TrueTone Ready</span>
            </div>
            <p className="text-[8px] text-gray-400 mt-1">Serial keys synced to Dubai diagnostic server</p>
          </div>
        </div>
        <div className="space-y-1.5 z-10">
          <div className="flex items-center justify-center gap-1 bg-emerald-500/15 border border-emerald-500/20 py-1 px-2.5 rounded-full">
            <Check className="w-3 h-3 text-emerald-500 stroke-[3]" />
            <span className="text-[8px] font-black text-emerald-400 uppercase tracking-widest">34-Point Post Check Ok</span>
          </div>
          <p className="text-[8px] text-gray-500 uppercase font-black">Quality Standard Tool Suite</p>
        </div>
      </div>
    </div>
  );
}
