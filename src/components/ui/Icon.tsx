type IconName =
  | "home"
  | "radar"
  | "board"
  | "bookmark"
  | "user"
  | "pin"
  | "clock"
  | "verified"
  | "map"
  | "list"
  | "car"
  | "shield"
  | "warning"
  | "fire"
  | "briefcase"
  | "news"
  | "tag"
  | "chevron"
  | "bell"
  | "external"
  | "check"
  | "thumb"
  | "flag"
  | "locate"
  | "arrow"
  | "close";

export function Icon({
  name,
  size = 20,
  strokeWidth = 1.9,
}: {
  name: IconName;
  size?: number;
  strokeWidth?: number;
}) {
  const paths: Record<IconName, React.ReactNode> = {
    home: (
      <>
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9,22 9,12 15,12 15,22" />
      </>
    ),
    radar: (
      <>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="3" />
        <path d="M12 4V2M20 12h2M12 20v2M4 12H2M14.2 9.8l4.7-4.7" />
      </>
    ),
    board: (
      <>
        <rect x="4" y="3" width="16" height="18" rx="3" />
        <path d="M8 8h8M8 12h8M8 16h5" />
      </>
    ),
    bookmark: <path d="M6 4.8A2.8 2.8 0 0 1 8.8 2h6.4A2.8 2.8 0 0 1 18 4.8V22l-6-3.8L6 22Z" />,
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4.5 21a7.5 7.5 0 0 1 15 0" />
      </>
    ),
    pin: (
      <>
        <path d="M20 10c0 5.5-8 12-8 12S4 15.5 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3.5 2" />
      </>
    ),
    verified: (
      <>
        <path d="m12 2 2.2 1.8 2.8-.2.7 2.7L20 8l-1.1 2.6.6 2.8-2.5 1.4-1.3 2.5-2.8-.4L10.5 19l-2.1-1.9-2.8.4-1.3-2.5-2.5-1.4.6-2.8L1.3 8l2.3-1.7.7-2.7 2.8.2L9.3 2l2.7 1Z" />
        <path d="m8.3 10.6 2.3 2.3 5-5" />
      </>
    ),
    map: (
      <>
        <path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3Z" />
        <path d="M9 3v15M15 6v15" />
      </>
    ),
    list: <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />,
    car: (
      <>
        <path d="m5 11 1.8-5h10.4l1.8 5 2 2v5h-2v2h-3v-2H8v2H5v-2H3v-5Z" />
        <path d="M5 11h14M7 14h.01M17 14h.01" />
      </>
    ),
    shield: <path d="M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10Zm-3-10 2 2 4-4" />,
    warning: (
      <>
        <path d="M10.3 3.7 2.2 18a2 2 0 0 0 1.8 3h16a2 2 0 0 0 1.8-3L13.7 3.7a2 2 0 0 0-3.4 0Z" />
        <path d="M12 9v4M12 17h.01" />
      </>
    ),
    fire: <path d="M13.5 2S14 6 10 9c-2.5 1.9-3.2 4.2-2 6.4.8-2 2.2-3.2 4-4.4-.2 2.7 1.5 4 2.7 5.3 1.1-1.2 2-2.8 1.8-4.8 1.8 1.6 3 3.5 2.5 6A7.3 7.3 0 0 1 12 22a7.2 7.2 0 0 1-7-7.4C5.2 9.2 11.5 7.5 13.5 2Z" />,
    briefcase: (
      <>
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2" />
      </>
    ),
    news: (
      <>
        <path d="M4 4h13v16H6a2 2 0 0 1-2-2Z" />
        <path d="M17 8h3v10a2 2 0 0 1-2 2h-1M8 8h5M8 12h5M8 16h3" />
      </>
    ),
    tag: (
      <>
        <path d="M20 13 13 20 3 10V3h7Z" />
        <circle cx="7.5" cy="7.5" r="1.2" />
      </>
    ),
    chevron: <path d="m8 10 4 4 4-4" />,
    bell: (
      <>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4" />
      </>
    ),
    external: <path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />,
    check: <path d="m5 12 4 4L19 6" />,
    thumb: <path d="M7 10v11H3V10h4Zm0 9h10.2a2 2 0 0 0 1.9-1.4l2.1-7A2 2 0 0 0 19.3 8H15l.7-3.5A2.1 2.1 0 0 0 11.8 3L7 10Z" />,
    flag: <path d="M5 22V4m0 1h11l-2 4 2 4H5" />,
    locate: (
      <>
        <circle cx="12" cy="12" r="3" />
        <circle cx="12" cy="12" r="8" />
        <path d="M12 2v2M22 12h-2M12 22v-2M2 12h2" />
      </>
    ),
    arrow: <path d="m9 18 6-6-6-6" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
  };
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

export type { IconName };
