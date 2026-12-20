import { BookingBanner } from "@/components/ui/BookingBanner";
import { bookingHref } from "@/lib/routes";

type Props = { title: string; description: string; service: string };

export function HubCta({ title, description, service }: Props) {
  return <BookingBanner title={title} description={description} bookHref={bookingHref(service)} />;
}
