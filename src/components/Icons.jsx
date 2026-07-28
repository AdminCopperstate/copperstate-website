const base = {
  width: 28,
  height: 28,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

export function IconGearSun(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="4.5" />
      {[...Array(8)].map((_, i) => {
        const angle = (i * Math.PI) / 4;
        const x1 = 12 + Math.cos(angle) * 7.2;
        const y1 = 12 + Math.sin(angle) * 7.2;
        const x2 = 12 + Math.cos(angle) * 10;
        const y2 = 12 + Math.sin(angle) * 10;
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
      })}
    </svg>
  );
}

export function IconDriveLink(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="7" cy="17" r="3" />
      <circle cx="17" cy="7" r="3" />
      <line x1="9.1" y1="14.9" x2="14.9" y2="9.1" />
    </svg>
  );
}

export function IconCase(props) {
  return (
    <svg {...base} {...props}>
      <rect x="3.5" y="8" width="17" height="11" rx="1.5" />
      <path d="M8.5 8V6.5A1.5 1.5 0 0 1 10 5h4a1.5 1.5 0 0 1 1.5 1.5V8" />
      <line x1="3.5" y1="13" x2="20.5" y2="13" />
    </svg>
  );
}

export function IconStar(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3.5l2.5 5.4 5.9.7-4.4 4.1 1.2 5.9-5.2-2.9-5.2 2.9 1.2-5.9-4.4-4.1 5.9-.7z" />
    </svg>
  );
}

export function IconRenovate(props) {
  return (
    <svg {...base} {...props}>
      <rect x="4" y="9" width="16" height="11" rx="1" />
      <path d="M8 9V6a4 4 0 0 1 8 0v3" />
    </svg>
  );
}

export function IconSupply(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7v5l3.2 2" />
    </svg>
  );
}

export function IconPhone(props) {
  return (
    <svg {...base} {...props}>
      <path d="M6.5 4.5h3l1.4 4-2 1.4a11 11 0 0 0 5.2 5.2l1.4-2 4 1.4v3a1.5 1.5 0 0 1-1.6 1.5A15.5 15.5 0 0 1 5 5.6a1.5 1.5 0 0 1 1.5-1.1z" />
    </svg>
  );
}

export function IconMail(props) {
  return (
    <svg {...base} {...props}>
      <rect x="3.5" y="5.5" width="17" height="13" rx="1.5" />
      <path d="M4 6.5l8 6.5 8-6.5" />
    </svg>
  );
}

export function IconShield(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3.5l7 2.6v5.4c0 5-3 8.4-7 9.7-4-1.3-7-4.7-7-9.7V6.1z" />
      <path d="M8.8 12.2l2.2 2.2 4.2-4.4" />
    </svg>
  );
}

export function IconHandshake(props) {
  return (
    <svg {...base} {...props}>
      <path d="M2.5 12.5l4-3.2a2 2 0 0 1 2.5 0l1.7 1.4" />
      <path d="M21.5 12.5l-4-3.2a2 2 0 0 0-2.5 0l-4 3.2 2.3 2a1.7 1.7 0 0 0 2.3-.1" />
      <path d="M9.5 13.9l2.3 2a1.7 1.7 0 0 0 2.3-.1" />
      <path d="M6.5 9.3L4 11.4v3.4l3 2.6" />
      <path d="M17.5 9.3L20 11.4v3.4l-3 2.6" />
    </svg>
  );
}

export function IconCompass(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M15 9l-2 5-4 1 2-5z" />
    </svg>
  );
}

export function IconMedal(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="14" r="5.5" />
      <path d="M9.5 9.2L7 3.5h3l2 4.3 2-4.3h3l-2.5 5.7" />
      <path d="M10.3 13.8l1.4 1.4 2.4-2.6" />
    </svg>
  );
}

export function IconUsers(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="8.5" cy="8.5" r="2.8" />
      <path d="M3.2 19c.6-3 2.6-4.8 5.3-4.8s4.7 1.8 5.3 4.8" />
      <circle cx="16.8" cy="9.2" r="2.3" />
      <path d="M14.8 14.6c2.2.2 4 1.8 4.5 4.4" />
    </svg>
  );
}

export function IconPin(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 21s6.5-5.9 6.5-11a6.5 6.5 0 0 0-13 0C5.5 15.1 12 21 12 21z" />
      <circle cx="12" cy="10" r="2.2" />
    </svg>
  );
}
