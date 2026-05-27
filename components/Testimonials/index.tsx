import { testimonials } from "@/data/testimonials";
import TestimonialsClient from "./TestimonialsClient";

export default function Testimonials() {
  return <TestimonialsClient testimonials={testimonials} />;
}
