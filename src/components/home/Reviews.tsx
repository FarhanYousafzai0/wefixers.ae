import { Quote, Smartphone } from "@/components/ui/icons";
import Image from "next/image";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { type Review, reviews } from "@/content/reviews";

/** Two identical tracks slide left by exactly one track width, so the loop has no visible seam. */
const MARQUEE_CSS = "@keyframes reviews-marquee { to { transform: translateX(-100%); } }";

export function Reviews() {
  if (reviews.length === 0) return null;

  return (
    <section id="reviews" className="py-16 bg-white border-b border-gray-200 scroll-mt-16">
      <style>{MARQUEE_CSS}</style>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-left mb-10 space-y-2">
          <Eyebrow>Customer Reviews</Eyebrow>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">What Our Customers Say</h2>
        </div>
      </div>
      <div className="relative w-full">
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-l from-white to-transparent z-10" />
        <div className="group flex overflow-hidden motion-reduce:overflow-x-auto py-2">
          <ReviewTrack />
          <ReviewTrack duplicate />
        </div>
      </div>
    </section>
  );
}

function ReviewTrack({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul
      aria-hidden={duplicate || undefined}
      className={`flex shrink-0 min-w-full gap-6 pr-6 animate-[reviews-marquee_60s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:animate-none ${
        duplicate ? "motion-reduce:hidden" : ""
      }`}
    >
      {reviews.map((review) => (
        <ReviewCard key={`${review.name}-${review.date}`} review={review} />
      ))}
    </ul>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <li className="w-[300px] sm:w-[360px] shrink-0 p-5 rounded-lg bg-[#f8f9fa] border border-gray-200/85 hover:border-gray-300 transition-all duration-300 flex flex-col justify-between text-left relative">
      <Quote className="absolute top-4 right-4 w-8 h-8 text-gray-200 pointer-events-none" />
      <div>
        <div className="flex items-center gap-3 mb-4">
          {review.photo ? (
            <Image
              src={review.photo}
              alt=""
              width={36}
              height={36}
              className="w-9 h-9 rounded-md object-cover border border-white shadow-xs shrink-0"
            />
          ) : (
            <span
              aria-hidden="true"
              className="card-icon w-9 h-9 rounded-md border border-white bg-blue-50 text-blue-600 shadow-xs shrink-0 flex items-center justify-center text-xs font-black uppercase"
            >
              {review.name.charAt(0)}
            </span>
          )}
          <div>
            <h3 className="font-black text-gray-900 text-xs">{review.name}</h3>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-wider">{review.location}</p>
          </div>
        </div>
        <div className="inline-flex items-center gap-1.5 mb-3 text-[11px] bg-white border border-gray-200 px-2.5 py-0.5 rounded-md text-gray-700 font-black tracking-tight">
          <Smartphone className="w-3 h-3 text-blue-600" />
          <span>{review.device}</span>
        </div>
        <p className="text-gray-500 text-xs leading-relaxed mb-4 italic">&ldquo;{review.text}&rdquo;</p>
      </div>
      <p className="pt-3 border-t border-gray-200 text-right text-[10px] font-black text-gray-400 tracking-wider uppercase">
        {review.date}
      </p>
    </li>
  );
}
