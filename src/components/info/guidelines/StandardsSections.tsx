import { equipment, partGrades, standards, type PartGrade } from "@/content/guidelines";

const badgeColors: Record<PartGrade["color"], string> = {
  emerald: "bg-emerald-50 text-emerald-700 border-emerald-100",
  indigo: "bg-indigo-50 text-indigo-700 border-indigo-100",
  blue: "bg-blue-50 text-blue-700 border-blue-100",
};

export function StandardsSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-left mb-8 space-y-2">
        <span className="text-[10px] font-black text-blue-600 tracking-wider uppercase">Expertise &amp; Training</span>
        <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">Trained, Clinical, Accountable</h2>
        <p className="text-xs sm:text-sm text-gray-500 max-w-3xl leading-relaxed">
          WeFixers is not a kiosk. Our engineers are trained to board level and follow documented standards on every single
          repair — the same discipline you would expect inside a microelectronics laboratory.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {standards.map(({ icon: Icon, title, desc }) => (
          <div
            key={title}
            className="bg-white border border-gray-200 rounded-2xl p-6 space-y-3 hover:border-blue-500/40 transition-colors shadow-xs"
          >
            <div className="h-12 w-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
              <Icon className="w-6 h-6" />
            </div>
            <h3 className="font-black text-gray-900 text-sm tracking-tight font-sans">{title}</h3>
            <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function EquipmentSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-left mb-8 space-y-2">
        <span className="text-[10px] font-black text-blue-600 tracking-wider uppercase">Professional Arsenal</span>
        <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">The Equipment Behind the Standard</h2>
        <p className="text-xs sm:text-sm text-gray-500 max-w-3xl leading-relaxed">
          World-class results require world-class tools. Here is the professional equipment our engineers use on every
          iPhone that comes through our lab.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {equipment.map(({ icon: Icon, title, desc }) => (
          <div
            key={title}
            className="bg-white border border-gray-200 rounded-2xl p-6 space-y-3 hover:border-blue-500/40 transition-colors shadow-xs flex items-start gap-4"
          >
            <div className="h-11 w-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100 shrink-0">
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-black text-gray-900 text-sm tracking-tight font-sans">{title}</h3>
              <p className="text-xs text-gray-500 leading-relaxed mt-1">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function PartGradesSection() {
  return (
    <section className="bg-white border-y border-gray-200 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-left max-w-3xl mb-10 space-y-2">
          <span className="text-[10px] font-black text-blue-600 tracking-wider uppercase">Radical Transparency</span>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">How We Grade Every Part</h2>
          <p className="text-xs sm:text-sm text-gray-500 max-w-3xl leading-relaxed">
            We never hide a cheap copy under a vague name. You choose your quality tier with full knowledge of exactly what
            goes into your iPhone.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {partGrades.map(({ name, badge, color, desc }) => (
            <div key={name} className="border border-gray-200 rounded-2xl p-6 space-y-3 shadow-xs bg-[#fafbfc]">
              <div className="flex items-center gap-2">
                <span
                  className={`px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider rounded-md border ${badgeColors[color]}`}
                >
                  {badge}
                </span>
              </div>
              <h3 className="font-black text-gray-900 text-base tracking-tight">{name}</h3>
              <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
