import { FaqList, type Faq } from "@/components/ui/FaqList";

type Props = { title: string; faqs: Faq[]; name: string; className: string };

export function RepairFaqs({ title, faqs, name, className }: Props) {
  return (
    <section className={`max-w-4xl mx-auto px-4 sm:px-6 ${className}`}>
      <div className="text-center mb-10 space-y-2">
        <span className="text-[10px] font-black text-blue-600 tracking-wider uppercase">Faq Panel</span>
        <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">{title}</h2>
      </div>
      <FaqList faqs={faqs} name={name} indicator="plus" />
    </section>
  );
}
