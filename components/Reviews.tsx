import { reviews } from "@/lib/reviews";

export default function Reviews() {
  return (
    <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {reviews.map((review) => (
        <div
          key={review.name + review.route}
          className="rounded-lg border border-zinc-200 p-4"
        >
          <div className="mb-2 text-amber-500">
            {"★".repeat(review.rating)}
            {"☆".repeat(5 - review.rating)}
          </div>
          <p className="text-sm text-zinc-700">&ldquo;{review.text}&rdquo;</p>
          <p className="mt-3 text-sm font-medium text-zinc-900">
            {review.name}
          </p>
          <p className="text-xs text-zinc-500">{review.route}</p>
        </div>
      ))}
    </section>
  );
}
