import CountryWrittenTestimonials from "./country-written-testimonials";

type Review = { title?: string; value?: string; label?: string; description?: string; image?: string; rating?: string };

export default function GmatReviewSlider({ items, title }: { items: Review[]; title?: string }) {
  const students = (Array.isArray(items) ? items : []).map(review => ({
    course: "GMAT",
    name: review.title,
    message: review.description,
    details: review.value || review.label,
    image: review.image,
    rating: review.rating,
  }));
  return <CountryWrittenTestimonials students={students} exam="GMAT" title={title} />;
}
