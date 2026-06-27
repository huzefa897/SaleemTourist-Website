export function Icon({
  d,
  className = "h-6 w-6",
}: {
  d: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}

export const icons = {
  award:
    "M12 15a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM8.2 13.5 6.5 21l5.5-2.5 5.5 2.5-1.7-7.5",
  briefcase:
    "M4 8h16v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V8ZM8 8V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M4 13h16",
  userCheck:
    "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM4 21a5 5 0 0 1 10-1M16 14l1.8 1.8L21 12.5",
  clock: "M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
  map: "M9 4 4 6v14l5-2 6 2 5-2V4l-5 2-6-2ZM9 4v14M15 6v14",
  plane:
    "M12 2.5 9.5 9 3 11l1.5 1.5L9 11l1 4-2 1.5 1 1L12 16l3 1.5 1-1-2-1.5 1-4 4.5 1.5L21 11l-6.5-2-2.5-6.5Z",
  road: "M9 3 6 21M15 3l3 18M11 9h2M10.3 14h3.4",
  building:
    "M5 21V6l7-3 7 3v15M5 21h14M9 21v-4h6v4M9 9h.01M9 13h.01M15 9h.01M15 13h.01",
  users:
    "M7 20v-1a4 4 0 0 1 4-4h0a4 4 0 0 1 4 4v1M11 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM17 9a2.5 2.5 0 1 0 0-5M19 20v-1a3.5 3.5 0 0 0-2.5-3.36",
  calendarHeart:
    "M4 5h16v16H4V5ZM4 9h16M8 3v4M16 3v4M12 13.5c-.6-1-1.6-1.5-2.5-1.2-1.3.4-1.7 1.9-1 3l3.5 3.7 3.5-3.7c.7-1.1.3-2.6-1-3-.9-.3-1.9.2-2.5 1.2Z",
  shield:
    "M12 3 4 6v6c0 5 3.5 7.5 8 9 4.5-1.5 8-4 8-9V6l-8-3ZM9.5 12l1.8 1.8L15 10",
  pin: "M12 21s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12ZM12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  mail: "M4 6h16v12H4V6Zm0 0 8 7 8-7",
  phone:
    "M6.5 4h3l1.5 4-2 1.5a11 11 0 0 0 5.5 5.5L16 13l4 1.5v3a2 2 0 0 1-2 2C10.5 19.5 4.5 13.5 4.5 6a2 2 0 0 1 2-2Z",
  chevronDown: "M6 9l6 6 6-6",
  arrowRight: "M5 12h14M13 6l6 6-6 6",
};
