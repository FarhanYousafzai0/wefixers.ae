import { FaqList, type Faq } from "@/components/ui/FaqList";

export function HubFaq({ title, name, faqs }: { title: string; name: string; faqs: Faq[] }) {
  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
      <div className="text-center mb-10 space-y-2">
        <span className="text-[10px] font-black text-blue-600 tracking-wider uppercase">Faq Panel</span>
        <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">{title}</h2>
      </div>
      <FaqList faqs={faqs} name={name} indicator="plus" />
    </section>
  );
}
