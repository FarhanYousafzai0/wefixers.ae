import { Suspense } from "react";
import { WhyChooseUs } from "@/components/ui/WhyChooseUs";
import { BookingForm } from "./BookingForm";
import { CallToAction } from "./CallToAction";
import { Expertise } from "./Expertise";
import { Guidelines } from "./Guidelines";
import { Hero } from "./Hero";
import { HomeFaqs } from "./HomeFaqs";
import { Reviews } from "./Reviews";
import { Services } from "./Services";

export function HomePage() {
  return (
    <>
      <Hero />
      <Suspense>
        <WhyChooseUs />
      </Suspense>
      <Suspense>
        <Services />
      </Suspense>
      <Suspense>
        <CallToAction />
      </Suspense>
      <Suspense>
        <Expertise />
      </Suspense>
      <Suspense>
        <Guidelines />
      </Suspense>
      <Suspense>
        <Reviews />
      </Suspense>
      <Suspense>
        <HomeFaqs />
      </Suspense>
      <Suspense>
        <BookingForm />
      </Suspense>
    </>
  );
}
