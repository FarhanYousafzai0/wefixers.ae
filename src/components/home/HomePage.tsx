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
      <WhyChooseUs />
      <Services />
      <CallToAction />
      <Expertise />
      <Guidelines />
      <Reviews />
      <HomeFaqs />
      <BookingForm />
    </>
  );
}
