import { reviews } from "@/lib/reviews";

export default function Reviews() {
  return (
    <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {reviews.map((review) => (
        <div
          key={review.name + review.route}
          className="rounded-[4px] border border-brand-line bg-white p-5"
        >
          <div className="mb-3 text-brand-bronze" aria-label={`${review.rating} out of 5`}>
            {"★".repeat(review.rating)}
            <span className="text-brand-line">
              {"★".repeat(5 - review.rating)}
            </span>
          </div>
          <p className="text-sm leading-relaxed text-brand-ink">
            &ldquo;{review.text}&rdquo;
          </p>
          <p className="mt-4 text-sm font-medium text-brand-navy">
            {review.name}
          </p>
          <p className="text-xs text-brand-ink-muted">{review.route}</p>
        </div>
      ))}
    </section>
  );
}
