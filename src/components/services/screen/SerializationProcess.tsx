const serializationSteps = [
  {
    badgeClass: "bg-blue-600/20 border-blue-500/20 text-blue-400",
    title: "Read original serial number",
    description:
      "Before repairing, we clip your broken screen to our JC-ID serialization programmer. It reads the raw cryptographic identification key (UID) from your screen's microchip and safely saves it to our database.",
  },
  {
    badgeClass: "bg-indigo-600/20 border-indigo-500/20 text-indigo-400",
    title: "Flash the new display chip",
    description:
      "We next mount your brand-new screen panel onto the diagnostic programmer. The saved cryptokey is decoded and written directly into the replacement screen's EPROM chip sector.",
  },
  {
    badgeClass: "bg-emerald-600/20 border-emerald-500/20 text-emerald-400",
    title: "Transfer IC Controller (Optional)",
    description:
      "For complete removal of warning messages, our level-4 micro-solderer desolders the controller microchip from your original flex cable and transplants it directly to your new display flex, securing 100% original setting logs.",
  },
];

export function SerializationProcess() {
  return (
    <section className="bg-slate-900 text-white py-16 mb-16 overflow-hidden relative">
      <div className="absolute inset-0 bg-blue-900/10 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
          <span className="text-[10px] font-black text-blue-400 tracking-wider uppercase bg-white/10 px-3 py-1 rounded-md inline-block">
            Why Competitors Break TrueTone
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">Our Advanced Screen Serialization Process</h2>
          <p className="text-sm text-slate-400 leading-relaxed">
            When most local shops swap an iPhone display, the built-in TrueTone sensor disables and you receive an &quot;Important
            Display Message&quot; warning. Here is how we bypass and solve this with clinical engineering.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {serializationSteps.map(({ badgeClass, title, description }, index) => (
            <div key={title} className="bg-white/5 border border-white/10 p-6 rounded-xl space-y-3">
              <div className={`w-9 h-9 border rounded-md flex items-center justify-center font-black ${badgeClass}`}>
                {index + 1}
              </div>
              <h4 className="font-black text-white text-sm">{title}</h4>
              <p className="text-xs text-slate-400 leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
