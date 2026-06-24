import routesData from "@/data/routes.json";

export interface Route {
  slug: string;
  from: string;
  to: string;
  distanceKm: number;
  durationHours: number;
  fare: number;
  blurb: string;
}

export const routes: Route[] = routesData;

export function getRouteBySlug(slug: string): Route | undefined {
  return routes.find((route) => route.slug === slug);
}
