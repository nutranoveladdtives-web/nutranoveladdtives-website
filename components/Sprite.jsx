/* Icon sprite: every <symbol> used anywhere on the site. */
export default function Sprite() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <linearGradient id="lf-g" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#1C7360" /><stop offset=".55" stopColor="#2A957A" /><stop offset="1" stopColor="#5CCBA8" /></linearGradient>
        <linearGradient id="lf-g2" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#155446" /><stop offset=".6" stopColor="#22846A" /><stop offset="1" stopColor="#35AE8B" /></linearGradient>
        <linearGradient id="lf-stem" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#1A6B57" /><stop offset="1" stopColor="#3CBA96" /></linearGradient>
        <symbol id="i-home" viewBox="0 0 32 32">
          <path d="M4 15 16 5l12 10M7.5 12.5V26a1.5 1.5 0 0 0 1.5 1.5h4.5v-7h5v7H23a1.5 1.5 0 0 0 1.5-1.5V12.5M22 5.5h3v3.5" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-leaf" viewBox="0 0 32 32">
          <path d="M16 3.5c5.5 4 8 9 8 13.5 0 5-3.6 8.6-8 10.5-4.4-1.9-8-5.5-8-10.5 0-4.5 2.5-9.5 8-13.5zM16 23v-8.5M16 27.5V30" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-doc" viewBox="0 0 32 32">
          <path d="M19.5 4H9.5A1.5 1.5 0 0 0 8 5.5v21A1.5 1.5 0 0 0 9.5 28h13a1.5 1.5 0 0 0 1.5-1.5V8.5zM19.5 4v4.5H24M12 13h5M19.5 13h.5M12 17h8M12 21h3M17.5 21h2.5" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-users" viewBox="0 0 32 32">
          <circle cx="12" cy="11" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4 26c.9-4.5 4-7 8-7s7.1 2.5 8 7M20.5 6.8a4.5 4.5 0 0 1 0 8.4M23 19.5c2.6.8 4.3 3 5 6.5M17 26h.01" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-phone" viewBox="0 0 32 32">
          <path d="M7 5h4.5l2.3 5.6-2.9 1.9a14 14 0 0 0 8.6 8.6l1.9-2.9L27 20.5V25a2 2 0 0 1-2.1 2C14.2 26.4 5.6 17.8 5 7.1A2 2 0 0 1 7 5zM19.5 5.5a7 7 0 0 1 7 7M19.5 9.5a3 3 0 0 1 3 3" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-search" viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M16 16l4.5 4.5M8 8.6a3.6 3.6 0 0 1 2.2-1.2" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-arrow" viewBox="0 0 24 24">
          <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-arrow-l" viewBox="0 0 24 24">
          <path d="M20 12H5M11 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-down" viewBox="0 0 24 24">
          <path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-menu" viewBox="0 0 24 24">
          <path d="M4 7h16M4 12h16M4 17h10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-close" viewBox="0 0 24 24">
          <path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-play" viewBox="0 0 24 24">
          <path d="M9.5 7.8v8.4l6.8-4.2z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-target" viewBox="0 0 32 32">
          <path d="M25.6 13.2A11 11 0 1 1 18.8 6.4" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M21 15.4A6.5 6.5 0 1 1 16.6 11" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="15" cy="17" r="1.6" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15 17 26 6M22 5.5l4 .5.5 4M4 6h.01M6.5 3.5h.01" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-chev" viewBox="0 0 24 24">
          <path d="M6 9.5l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-flag" viewBox="0 0 32 32">
          <path d="M8 28V4.5M8 6h13.5L19 10.5l2.5 4.5H8M5 28h6M15 26.5c3-.6 5.8-2.2 8-4.5M25.5 19h.01M27 16h.01" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-globe" viewBox="0 0 32 32">
          <path d="M27.5 16A11.5 11.5 0 1 1 22 6.2" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4.5 16h23M16 4.5c3.3 3.4 5 7.2 5 11.5s-1.7 8.1-5 11.5c-3.3-3.4-5-7.2-5-11.5s1.7-8.1 5-11.5zM6.5 9.5h9M18 9.5h7.5M6.5 22.5h19M25.5 5.5h.01" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-user" viewBox="0 0 32 32">
          <circle cx="16" cy="12" r="5" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M9.5 13.5v-2a6.5 6.5 0 0 1 13 0v2M9.5 11.5v4M22.5 11.5v4M22.5 15.5c0 2.2-1.6 3.5-3.8 3.5h-1.2M6 28c.9-4.6 4.8-7.5 10-7.5s9.1 2.9 10 7.5M16 25h.01" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="s-poultry" viewBox="0 0 32 32">
          <path d="M11 6c0-1.6 1.2-2.6 2.4-2.1.7-1.2 2.6-1 2.8.5 1.3-.2 2 1 1.3 2M10 9.5c-1.5-.3-3 .3-3.8 1.4l2.3.8M10 8a3.5 3.5 0 0 1 6.6 1.7c-.1 2.3-1.8 3.3-1.8 5.3 0 1.4 1.3 2.1 2.6 1.5 2.5-1.2 5-4.4 5.7-8 2.8 2.3 4 6.4 2.8 10.2C24.6 23 20.7 26 16 26c-4.8 0-8-3.4-8-7.8 0-2.6 1.4-4.4 1.4-6.3 0-1.4.2-3 .6-3.9zM14 26v3M18 26v3M12.5 29h7" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="s-pig" viewBox="0 0 32 32">
          <path d="M9 10.5 7 6.5l5 2.2A13 13 0 0 1 17 8c5.8 0 10 3.6 10 8.6 0 3-1.5 5.3-3.8 6.7V27h-3.4v-2.4a14 14 0 0 1-5.6 0V27H10.8v-3.7A8 8 0 0 1 8 20H4.5v-6.5H7a8 8 0 0 1 2-3zM27 15c1.5 0 2 1 2 2.3M12 14.5h.1" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="s-cattle" viewBox="0 0 32 32">
          <path d="M4 8c1.6 2.4 3.6 3 6 2.7M28 8c-1.6 2.4-3.6 3-6 2.7M10 10.7C10.6 8.5 13 7.5 16 7.5s5.4 1 6 3.2l-.5 5.5c1.3 1.7 1.8 3.7 1.3 5.6-.7 2.6-3.3 4.7-6.8 4.7s-6.1-2.1-6.8-4.7c-.5-1.9 0-3.9 1.3-5.6zM10 12.5H6.5c.4 1.6 1.8 2.5 3.8 2.3M22 12.5h3.5c-.4 1.6-1.8 2.5-3.8 2.3M13.5 22.5h.1M18.5 22.5h.1M13 15h.1M19 15h.1" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="s-aqua" viewBox="0 0 32 32">
          <path d="M3.5 16c3.4-5 8-7.5 13-7.5 4.4 0 8 2.3 10.5 5.5L30 9.5v13L27 18c-2.5 3.2-6.1 5.5-10.5 5.5-5 0-9.6-2.5-13-7.5zM9 15h.1M14.5 11.5c1.5 3 1.5 6 0 9" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="s-dog" viewBox="0 0 32 32">
          <path d="M16 17.5c-3.5 0-6.5 3.5-6.5 6.3 0 1.9 1.6 2.7 3.3 2.7 1.4 0 2.1-.7 3.2-.7s1.8.7 3.2.7c1.7 0 3.3-.8 3.3-2.7 0-2.8-3-6.3-6.5-6.3z" fill="none" stroke="currentColor" strokeWidth="1.35" />
          <ellipse cx="8.5" cy="13" rx="2.3" ry="2.8" fill="none" stroke="currentColor" strokeWidth="1.35" />
          <ellipse cx="23.5" cy="13" rx="2.3" ry="2.8" fill="none" stroke="currentColor" strokeWidth="1.35" />
          <ellipse cx="12.5" cy="7.5" rx="2.3" ry="2.8" fill="none" stroke="currentColor" strokeWidth="1.35" />
          <ellipse cx="19.5" cy="7.5" rx="2.3" ry="2.8" fill="none" stroke="currentColor" strokeWidth="1.35" />
        </symbol>
        <symbol id="i-linkedin" viewBox="0 0 32 32">
          <rect x="4.5" y="4.5" width="23" height="23" rx="5" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M10.5 14v8M10.5 10.2v.01M15.5 22v-8M15.5 17.5c0-2.2 1.4-3.6 3.2-3.6s2.8 1.3 2.8 3.6V22" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-youtube" viewBox="0 0 32 32">
          <rect x="3.5" y="7" width="25" height="18" rx="5.5" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M13.5 12.2v7.6l6.5-3.8z" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-pin" viewBox="0 0 32 32">
          <path d="M16 26s8.5-7.3 8.5-14a8.5 8.5 0 0 0-17 0c0 6.7 8.5 14 8.5 14z" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="16" cy="12" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M9.5 28.5h4M18.5 28.5h4M16 28.5h.01" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-mail" viewBox="0 0 32 32">
          <rect x="4" y="7" width="24" height="18" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M5 9l11 8.5L27 9M5 23.5l7.5-7M27 23.5l-7.5-7" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-chat" viewBox="0 0 32 32">
          <path d="M27 15c0 5.5-4.9 9.5-11 9.5-1.5 0-3-.2-4.3-.7L6 26.5l1.6-4.6A9 9 0 0 1 5 15c0-5.5 4.9-9.5 11-9.5S27 9.5 27 15z" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M11 12.5h6M19.5 12.5h1.5M11 17h3M16.5 17h4.5" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-leaf-real" viewBox="-20 -64 40 66" overflow="visible">
          <path d="M0 0C9-6 17-22 15-38 13-50 6-57 1-62-5-56-13-47-15-35-17-20-9-6 0 0Z" fill="url(#lf-g)" />
          <path d="M0 0C9-6 17-22 15-38 13-50 6-57 1-62 2-44 2-20 0 0Z" fill="#0A3A2F" fillOpacity=".22" />
          <path d="M-11-30C-8-44-3-54 1-62-4-54-9-46-11-30Z" fill="#fff" fillOpacity=".12" />
          <path d="M0 0C1.5-20 1.8-42 1-62" fill="none" stroke="#CDEFE4" strokeOpacity=".75" strokeWidth="1.1" strokeLinecap="round" />
          <g fill="none" stroke="#CDEFE4" strokeOpacity=".38" strokeWidth=".6" strokeLinecap="round">
            <path d="M.8-10C-3-13-7-17-9-22M1.2-22C-3-26-7-31-9-36M1.4-34C-2-38-5-43-6-47M1.3-45C-1-48-3-51-3.5-54" />
            <path d="M.9-12C4-15 8-19 10-24M1.3-24C5-28 9-33 10-38M1.4-36C4-40 7-45 7.5-48M1.3-47C3-50 4.5-53 5-55" />
          </g>
        </symbol>
        <symbol id="i-leaf-real-b" viewBox="-20 -64 40 66" overflow="visible">
          <path d="M0 0C9-6 17-22 15-38 13-50 6-57 1-62-5-56-13-47-15-35-17-20-9-6 0 0Z" fill="url(#lf-g2)" />
          <path d="M0 0C9-6 17-22 15-38 13-50 6-57 1-62 2-44 2-20 0 0Z" fill="#0A3A2F" fillOpacity=".22" />
          <path d="M-11-30C-8-44-3-54 1-62-4-54-9-46-11-30Z" fill="#fff" fillOpacity=".12" />
          <path d="M0 0C1.5-20 1.8-42 1-62" fill="none" stroke="#CDEFE4" strokeOpacity=".55" strokeWidth="1.1" strokeLinecap="round" />
          <g fill="none" stroke="#CDEFE4" strokeOpacity=".38" strokeWidth=".6" strokeLinecap="round">
            <path d="M.8-10C-3-13-7-17-9-22M1.2-22C-3-26-7-31-9-36M1.4-34C-2-38-5-43-6-47M1.3-45C-1-48-3-51-3.5-54" />
            <path d="M.9-12C4-15 8-19 10-24M1.3-24C5-28 9-33 10-38M1.4-36C4-40 7-45 7.5-48M1.3-47C3-50 4.5-53 5-55" />
          </g>
        </symbol>
        <symbol id="i-sprig" viewBox="0 0 120 120" overflow="visible">
          <path d="M18 116C34 92 52 70 72 50S94 26 101 20" fill="none" stroke="url(#lf-stem)" strokeWidth="2.4" strokeLinecap="round" />
          <use href="#i-leaf-real" x="0" y="0" width="40" height="66" transform="translate(30 98) rotate(-62) scale(.5) translate(-20 -64)" />
          <use href="#i-leaf-real-b" width="40" height="66" transform="translate(32 96) rotate(70) scale(.46) translate(-20 -64)" />
          <use href="#i-leaf-real" width="40" height="66" transform="translate(48 77) rotate(-48) scale(.55) translate(-20 -64)" />
          <use href="#i-leaf-real-b" width="40" height="66" transform="translate(50 75) rotate(82) scale(.5) translate(-20 -64)" />
          <use href="#i-leaf-real" width="40" height="66" transform="translate(68 55) rotate(-36) scale(.52) translate(-20 -64)" />
          <use href="#i-leaf-real-b" width="40" height="66" transform="translate(70 53) rotate(92) scale(.47) translate(-20 -64)" />
          <use href="#i-leaf-real" width="40" height="66" transform="translate(88 33) rotate(-24) scale(.42) translate(-20 -64)" />
          <use href="#i-leaf-real-b" width="40" height="66" transform="translate(90 31) rotate(100) scale(.38) translate(-20 -64)" />
          <use href="#i-leaf-real" width="40" height="66" transform="translate(100 21) rotate(44) scale(.32) translate(-20 -64)" />
        </symbol>
        <symbol id="x-reg" viewBox="0 0 32 32">
          <path d="M10 6H7.5a2 2 0 0 0-2 2v18a2 2 0 0 0 2 2H15M18 6h2.5a2 2 0 0 1 2 2v3.5M10 3.8h8v4.4h-8z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M9.5 13.5h9M9.5 17.5h6.5M9.5 21.5h4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="m25.6 12.6 2.8 2.8-9.2 9.2-3.8 1 1-3.8zM23.4 14.8l2.8 2.8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="x-select" viewBox="0 0 32 32">
          <path d="M3.5 11 13 6l9.5 5v5.5M3.5 11v10.5L13 27l4-2.2M3.5 11 13 16l9.5-5M13 16v11" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="22.5" cy="21.5" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path d="m25.6 24.6 3 3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </symbol>
        <symbol id="x-tech" viewBox="0 0 32 32">
          <path d="M17.5 3.5H7a2 2 0 0 0-2 2v21a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V11zM17.5 3.5V11H25" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="15" cy="19" r="2.6" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path d="M15 13.6v1.6M15 22.8v1.6M9.6 19h1.6M18.8 19h1.6M11.2 15.2l1.1 1.1M17.7 21.7l1.1 1.1M11.2 22.8l1.1-1.1M17.7 16.3l1.1-1.1" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </symbol>
        <symbol id="x-qc" viewBox="0 0 32 32">
          <path d="M10 6H7.5a2 2 0 0 0-2 2v18a2 2 0 0 0 2 2H15M18.5 6H21a2 2 0 0 1 2 2v4.5M10.5 4h7.5v4h-7.5zM9.5 14.5l1.8 1.8 3.2-3.2M9.5 21l1.8 1.8 3.2-3.2" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="m23.5 16 5 2v4c0 3.2-2 5.3-5 6.5-3-1.2-5-3.3-5-6.5v-4zM21.3 22.2l1.6 1.6 3-3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="x-pack" viewBox="0 0 32 32">
          <path d="M4.5 10.5 16 4.5l11.5 6v11L16 27.5l-11.5-6zM4.5 10.5 16 16.5l11.5-6M16 16.5v11M10.2 7.5l11.5 6v4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="x-ship" viewBox="0 0 32 32">
          <path d="M4 19.5h24l-3.2 6H7.2zM8 19.5V15h16v4.5M12.5 15v-4h7v4M16 11V6.5M3 29c2.2 1.3 4.3 1.3 6.5 0s4.3-1.3 6.5 0 4.3 1.3 6.5 0 4.3-1.3 6.5 0" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M11 17.2h2M15 17.2h2M19 17.2h2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </symbol>
        <symbol id="x-replay" viewBox="0 0 32 32">
          <path d="M26.5 16A10.5 10.5 0 1 1 23.4 8.6M26 4.5v6h-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="x-plane" viewBox="0 0 32 32">
          <path d="M3 15 29 4l-8.5 23.5-5-9.5zM15.5 18 29 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </symbol>
        <symbol id="x-factory" viewBox="0 0 32 32">
          <path d="M4 27.5V14l7 4v-4l7 4v-4l7 4V5.5h3v22zM2.5 27.5h27M8.5 22.5h2M14.5 22.5h2M20.5 22.5h2" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="x-building" viewBox="0 0 32 32">
          <path d="M7 28V5.5h13V28M20 12h6v16M4 28h24M11 9.5h1.5M15 9.5h1.5M11 14h1.5M15 14h1.5M11 18.5h1.5M15 18.5h1.5M12.5 28v-4.5h3V28M23 16.5v.5M23 21v.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="x-vet" viewBox="0 0 32 32">
          <path d="M8 4.5H6.5v8a6.5 6.5 0 0 0 13 0v-8H18M13 19v3.5a5.5 5.5 0 0 0 11 0V19M24 18.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="x-flask" viewBox="0 0 32 32">
          <path d="M11.5 4h9M13.5 4v8.5L6.4 24.6A2.3 2.3 0 0 0 8.4 28h15.2a2.3 2.3 0 0 0 2-3.4L18.5 12.5V4M9.3 19.5h13.4M14 23.5h.1M18 22h.1" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="x-scope" viewBox="0 0 32 32">
          <path d="m12 4.5 6 3.2-4.4 8.3-6-3.2zM13.6 16l1.9 3.5M6 28h20M20.5 28a8.5 8.5 0 0 0-1.4-15.6M10.5 24.5h9M16.5 6l1.5-2.8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="x-gear" viewBox="0 0 32 32">
          <path d="M16 11.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zM16 4v3.5M16 24.5V28M4 16h3.5M24.5 16H28M7.5 7.5 10 10M22 22l2.5 2.5M7.5 24.5 10 22M22 10l2.5-2.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="x-chart" viewBox="0 0 32 32">
          <path d="M4.5 27.5h23M7 22l6-6 4.5 4.5L27 11M21 11h6v6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="x-quote" viewBox="0 0 32 32">
          <path d="M13 9C8 10.5 5 14.5 5 19.5a4.5 4.5 0 1 0 4.5-4.5M27 9c-5 1.5-8 5.5-8 10.5a4.5 4.5 0 1 0 4.5-4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="x-expand" viewBox="0 0 32 32">
          <path d="M19 5h8v8M13 27H5v-8M27 5l-9 9M5 27l9-9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="x-copy" viewBox="0 0 32 32">
          <path d="M11.5 11.5h15v15h-15zM20.5 11.5v-6h-15v15h6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="x-case" viewBox="0 0 32 32">
          <path d="M4.5 10.5h23v16h-23zM12 10.5V6.5h8v4M4.5 17h23M14.5 17v2.5h3V17" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="bl-clock" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.7" />
          <path d="M12 7v5l3.5 2" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="bl-list" viewBox="0 0 24 24">
          <path d="M9 6h11M9 12h11M9 18h11" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <circle cx="4.5" cy="6" r="1.4" fill="currentColor" />
          <circle cx="4.5" cy="12" r="1.4" fill="currentColor" />
          <circle cx="4.5" cy="18" r="1.4" fill="currentColor" />
        </symbol>
        <symbol id="bl-link" viewBox="0 0 24 24">
          <path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </symbol>
        <symbol id="bl-in" viewBox="0 0 24 24">
          <path d="M6.5 9.5v8M6.5 6.5v.01M10.5 17.5v-5a3 3 0 0 1 6 0v5M10.5 9.5v8" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
        </symbol>
        <symbol id="bl-wa" viewBox="0 0 24 24">
          <path d="M4 20l1.2-4A8 8 0 1 1 8 18.8z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 .8a5 5 0 0 1-2.7-2.7l.8-1-1-2z" fill="currentColor" />
        </symbol>
        <symbol id="bl-x" viewBox="0 0 24 24">
          <path d="M5 5l14 14M19 5L5 19" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
        </symbol>
        <symbol id="bl-book" viewBox="0 0 24 24">
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5zM4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        </symbol>
        <symbol id="bl-search" viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path d="M16 16l4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </symbol>
        <symbol id="pk-drop" viewBox="0 0 32 32">
          <path d="M16 3.5c5.6 7 9 12.2 9 16.6a9 9 0 0 1-18 0c0-4.4 3.4-9.6 9-16.6z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M11.5 20.5a4.5 4.5 0 0 0 4.5 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </symbol>
        <symbol id="pk-cat" viewBox="0 0 32 32">
          <path d="M16 4c6 4 9 9 9 14a9 9 0 0 1-18 0c0-5 3-10 9-14zM16 27V14M16 19l-4-3M16 22l4-3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="pk-func" viewBox="0 0 32 32">
          <path d="M3 17h6l3-7 4 13 4-10 2 4h7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="pk-pack" viewBox="0 0 32 32">
          <path d="M12.5 4h7v4h-7zM11 8h10l2 4v14a2 2 0 0 1-2 2H11a2 2 0 0 1-2-2V12zM9 15h14M9 22h14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </symbol>
        <symbol id="pk-species" viewBox="0 0 32 32">
          <circle cx="11" cy="11" r="4" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="22" cy="12" r="3" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path d="M4 26c1-5 4-8 7-8s6 3 7 8M17 25c.8-3.6 2.8-6 5-6s4.2 2.4 5 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </symbol>
        <symbol id="pk-shield" viewBox="0 0 32 32">
          <path d="M16 3.5l10 3.6v7.5c0 7-4.6 11.6-10 13.9C10.6 26.2 6 21.6 6 14.6V7.1z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M11.5 15.5l3.2 3.2 6-6.4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="pk-gut" viewBox="0 0 32 32">
          <path d="M8 5h12a5 5 0 0 1 0 10h-8a4 4 0 0 0 0 8h12a3 3 0 0 1 0 6h-3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8 5a3 3 0 0 0 0 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </symbol>
        <symbol id="pk-wave" viewBox="0 0 32 32">
          <path d="M3 20c3 0 3-2.5 6.5-2.5S13 20 16 20s3.5-2.5 6.5-2.5S26 20 29 20M3 26c3 0 3-2.5 6.5-2.5S13 26 16 26s3.5-2.5 6.5-2.5S26 26 29 26M16 3.5c3 3.8 4.8 6.4 4.8 8.8a4.8 4.8 0 0 1-9.6 0c0-2.4 1.8-5 4.8-8.8z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="pk-flask" viewBox="0 0 32 32">
          <path d="M12 4h8M13.5 4v8L6.2 25.3A2.2 2.2 0 0 0 8.1 28.5h15.8a2.2 2.2 0 0 0 1.9-3.2L18.5 12V4M9.2 20h13.6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="pk-cross" viewBox="0 0 32 32">
          <path d="M12.5 4.5h7v8h8v7h-8v8h-7v-8h-8v-7h8z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </symbol>
        <symbol id="pk-leaf" viewBox="0 0 32 32">
          <path d="M6 26C6 13 13 6 27 5c0 14-7 21-19 21zM6 26l12-12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="pk-target" viewBox="0 0 32 32">
          <circle cx="16" cy="16" r="11" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="16" cy="16" r="6" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="16" cy="16" r="1.8" fill="currentColor" />
        </symbol>
        <symbol id="pk-cog" viewBox="0 0 32 32">
          <circle cx="16" cy="16" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path d="M16 3.5v4M16 24.5v4M3.5 16h4M24.5 16h4M7.2 7.2l2.8 2.8M22 22l2.8 2.8M7.2 24.8l2.8-2.8M22 10l2.8-2.8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="16" cy="16" r="9" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </symbol>
        <symbol id="bi-thermo" viewBox="0 0 48 48">
          <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17 8a4 4 0 0 1 8 0v20.5a7 7 0 1 1-8 0z" />
            <path style={{ stroke: "var(--bia)" }} d="M21 15v16" />
            <circle style={{ stroke: "var(--bia)", fill: "var(--bia)" }} cx="21" cy="34" r="3.2" />
            <path d="M33 10v8M29 14h8M30.2 11.2l5.6 5.6M35.8 11.2l-5.6 5.6" />
            <path style={{ stroke: "var(--bia)" }} d="M31 27h7M31 31h5" />
          </g>
        </symbol>
        <symbol id="bi-o2" viewBox="0 0 48 48">
          <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="20" cy="23" r="13" />
            <circle style={{ stroke: "var(--bia)" }} cx="37" cy="11" r="5" />
            <circle cx="38" cy="32" r="3.5" />
            <circle style={{ stroke: "var(--bia)" }} cx="9" cy="41" r="2.5" />
            <circle cx="16.5" cy="22" r="5" strokeWidth="2.2" />
            <path style={{ stroke: "var(--bia)" }} d="M24 24.6a2.4 2.4 0 1 1 4.4 1.3L24 31h4.8" strokeWidth="2" />
          </g>
        </symbol>
        <symbol id="bi-heart" viewBox="0 0 48 48">
          <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M24 40S7 30 7 18a8.5 8.5 0 0 1 17-2 8.5 8.5 0 0 1 17 2c0 12-17 22-17 22z" />
            <path style={{ stroke: "var(--bia)" }} d="M4 24h9l3-6 5 12 4-9 3 3h16" />
          </g>
        </symbol>
        <symbol id="bi-droptemp" viewBox="0 0 48 48">
          <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 6c7 9 11 15 11 20.5a11 11 0 0 1-22 0C7 21 11 15 18 6z" />
            <path style={{ stroke: "var(--bia)" }} d="M12.5 27a5.5 5.5 0 0 0 5.5 5" />
            <path d="M35 12a3 3 0 0 1 6 0v17a5 5 0 1 1-6 0z" />
            <path style={{ stroke: "var(--bia)" }} d="M38 18v13" />
          </g>
        </symbol>
        <symbol id="bi-barrier" viewBox="0 0 48 48">
          <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 16h36M6 26h36M6 36h36M6 16v20M42 16v20M15 16v10M24 16v10M33 16v10M10 26v10M19 26v10M28 26v10M37 26v10" />
            <path style={{ stroke: "var(--bia)" }} d="M24 4l8 3v4.5c0 3.6-3.4 5.5-8 6.5-4.6-1-8-2.9-8-6.5V7z" />
          </g>
        </symbol>
        <symbol id="bi-microbes" viewBox="0 0 48 48">
          <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <rect x="6" y="9" width="17" height="8" rx="4" transform="rotate(-20 14.5 13)" />
            <circle style={{ stroke: "var(--bia)" }} cx="34" cy="13" r="6" />
            <circle cx="15" cy="34" r="7" />
            <rect style={{ stroke: "var(--bia)" }} x="27" y="29" width="16" height="7.5" rx="3.75" transform="rotate(25 35 32.75)" />
            <path style={{ stroke: "var(--bia)", fill: "var(--bia)" }} d="M14 32.5h.1M17 35.5h.1M33 11.5h.1" />
          </g>
        </symbol>
        <symbol id="bi-grain" viewBox="0 0 48 48">
          <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M24 42V14" />
            <path d="M24 22c-5 0-8-3-8-8 5 0 8 3 8 8zM24 22c5 0 8-3 8-8-5 0-8 3-8 8zM24 31c-5 0-8-3-8-8 5 0 8 3 8 8zM24 31c5 0 8-3 8-8-5 0-8 3-8 8zM24 13c-3-2-3-6 0-8 3 2 3 6 0 8z" />
            <path style={{ stroke: "var(--bia)" }} d="M6 40c3-4 6-6 10-6M42 40c-3-4-6-6-10-6" />
          </g>
        </symbol>
        <symbol id="bi-cells" viewBox="0 0 48 48">
          <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 8l8 4.5v9L14 26l-8-4.5v-9zM30 8l8 4.5v9L30 26l-8-4.5v-9zM22 22l8 4.5v9L22 40l-8-4.5v-9z" />
            <path style={{ stroke: "var(--bia)" }} d="M38 30v10M33 35h10" />
          </g>
        </symbol>
        <symbol id="bi-bacshield" viewBox="0 0 48 48">
          <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M24 4l16 6v11c0 11-7 18-16 22C15 39 8 32 8 21V10z" />
            <rect style={{ stroke: "var(--bia)" }} x="16" y="18" width="16" height="8" rx="4" />
            <path style={{ stroke: "var(--bia)" }} d="M14 14l20 16" />
          </g>
        </symbol>
        <symbol id="bi-macro" viewBox="0 0 48 48">
          <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M24 7c7 0 9 4 14 6s4 9 2 14-2 12-10 13-11-3-17-4-9-8-6-14 9-15 17-15z" />
            <circle style={{ stroke: "var(--bia)" }} cx="25" cy="24" r="6" />
            <circle style={{ stroke: "var(--bia)", fill: "var(--bia)" }} cx="13" cy="19" r="1.6" />
            <circle style={{ stroke: "var(--bia)", fill: "var(--bia)" }} cx="35" cy="31" r="1.6" />
            <circle style={{ stroke: "var(--bia)", fill: "var(--bia)" }} cx="31" cy="14" r="1.6" />
          </g>
        </symbol>
        <symbol id="bi-gut" viewBox="0 0 48 48">
          <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M13 8h18a7 7 0 0 1 0 14H18a5.5 5.5 0 0 0 0 11h17a4 4 0 0 1 0 8h-5" />
            <path d="M13 8a4.5 4.5 0 0 0 0 9" />
            <path style={{ stroke: "var(--bia)" }} d="M7 26v10M41 8v8M4 31h6M38 12h6" />
          </g>
        </symbol>
        <symbol id="bi-growth" viewBox="0 0 48 48">
          <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 42h36" />
            <path d="M10 42V32h6v10M21 42V25h6v17M32 42V17h6v25" />
            <path style={{ stroke: "var(--bia)" }} d="M8 24L20 14l7 5L40 7M33 7h7v7" />
          </g>
        </symbol>
        <symbol id="bi-antibody" viewBox="0 0 48 48">
          <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M24 42V26M24 26l-9-9M24 26l9-9M15 17l-5-5M33 17l5-5" />
            <path style={{ stroke: "var(--bia)" }} d="M11 21l-5-5M37 21l5-5M8 10l3 3M40 10l-3 3" />
            <circle style={{ stroke: "var(--bia)", fill: "var(--bia)" }} cx="24" cy="26" r="2" />
          </g>
        </symbol>
        <symbol id="bi-virus" viewBox="0 0 48 48">
          <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="24" cy="24" r="10" />
            <path d="M24 14V7M24 34v7M14 24H7M34 24h7M17 17l-5-5M31 31l5 5M17 31l-5 5M31 17l5-5" />
            <circle style={{ stroke: "var(--bia)", fill: "var(--bia)" }} cx="24" cy="6" r="2" />
            <circle style={{ stroke: "var(--bia)", fill: "var(--bia)" }} cx="24" cy="42" r="2" />
            <circle style={{ stroke: "var(--bia)", fill: "var(--bia)" }} cx="6" cy="24" r="2" />
            <circle style={{ stroke: "var(--bia)", fill: "var(--bia)" }} cx="42" cy="24" r="2" />
            <circle style={{ stroke: "var(--bia)" }} cx="21" cy="22" r="2" />
            <circle style={{ stroke: "var(--bia)" }} cx="27" cy="27" r="1.5" />
          </g>
        </symbol>
        <symbol id="bi-leaf" viewBox="0 0 48 48">
          <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 40C8 21 19 9 41 7c0 22-12 33-33 33zM8 40l18-18" />
            <path style={{ stroke: "var(--bia)" }} d="M33 30l2-5 2 5 5 2-5 2-2 5-2-5-5-2zM10 10l1.4-3.5L13 10l3.5 1.4L13 13l-1.6 3.5L10 13l-3.5-1.6z" />
          </g>
        </symbol>
        <symbol id="bi-liver" viewBox="0 0 48 48">
          <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 18c0-6 6-9 14-9 9 0 20 1 20 8 0 8-10 17-21 21-4 1.5-6-1-6-5 0-5-7-6-7-15z" />
            <path style={{ stroke: "var(--bia)" }} d="M24 14v12M18 20h12" />
          </g>
        </symbol>
        <symbol id="bi-immune" viewBox="0 0 48 48">
          <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M24 4l16 6v11c0 11-7 18-16 22C15 39 8 32 8 21V10z" />
            <path style={{ stroke: "var(--bia)" }} d="M24 15v14M17 22h14" />
          </g>
        </symbol>
        <symbol id="bi-oil" viewBox="0 0 48 48">
          <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6c7 9 11 15 11 20.5a11 11 0 0 1-22 0C9 21 13 15 20 6z" />
            <path style={{ stroke: "var(--bia)" }} d="M14.5 27a5.5 5.5 0 0 0 5.5 5" />
            <path style={{ stroke: "var(--bia)" }} d="M36 20l7 2.5v5c0 5-3 8-7 10-4-2-7-5-7-10v-5z" />
          </g>
        </symbol>
        <symbol id="bi-molecule" viewBox="0 0 48 48">
          <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="24" cy="24" r="5" />
            <circle cx="10" cy="12" r="4" />
            <circle style={{ stroke: "var(--bia)" }} cx="38" cy="12" r="4" />
            <circle style={{ stroke: "var(--bia)" }} cx="10" cy="38" r="4" />
            <circle cx="38" cy="38" r="4" />
            <path d="M20 21l-7-6M28 21l7-6M20 27l-7 8M28 27l7 8" />
          </g>
        </symbol>
        <symbol id="bi-absorb" viewBox="0 0 48 48">
          <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 40h38M8 40V26a4 4 0 0 1 8 0v14M20 40V22a4 4 0 0 1 8 0v18M32 40V26a4 4 0 0 1 8 0v14" />
            <path style={{ stroke: "var(--bia)" }} d="M12 6v10M9 13l3 3 3-3M24 4v10M21 11l3 3 3-3M36 6v10M33 13l3 3 3-3" />
          </g>
        </symbol>
        <symbol id="bi-gel" viewBox="0 0 48 48">
          <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 38h40" />
            <path d="M8 38c2-9 8-13 16-13s14 4 16 13" />
            <path style={{ stroke: "var(--bia)" }} d="M6 30c3-10 10-15 18-15s15 5 18 15" />
            <path style={{ stroke: "var(--bia)" }} d="M24 5v5M17 7l1.5 4.5M31 7l-1.5 4.5" />
          </g>
        </symbol>
        <symbol id="bi-bandage" viewBox="0 0 48 48">
          <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <rect x="5" y="17" width="38" height="14" rx="7" transform="rotate(-35 24 24)" />
            <rect style={{ stroke: "var(--bia)" }} x="18" y="17" width="12" height="14" rx="2" transform="rotate(-35 24 24)" />
            <path style={{ stroke: "var(--bia)", fill: "var(--bia)" }} d="M22 23h.1M26 25h.1M24 21h.1M24 27h.1" />
          </g>
        </symbol>
        <symbol id="bi-paw" viewBox="0 0 48 48">
          <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <ellipse cx="24" cy="32" rx="9" ry="7.5" />
            <ellipse cx="11" cy="21" rx="3.5" ry="4.5" />
            <ellipse cx="19" cy="13" rx="3.5" ry="4.5" />
            <ellipse cx="29" cy="13" rx="3.5" ry="4.5" />
            <ellipse cx="37" cy="21" rx="3.5" ry="4.5" />
            <path style={{ stroke: "var(--bia)" }} d="M24 28v8M20 32h8" />
          </g>
        </symbol>
        <symbol id="bi-spray" viewBox="0 0 48 48">
          <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 18h12v4l3 4v16H11V26l3-4zM16 18v-6h6l4-4h6M22 12v-1" />
            <path style={{ stroke: "var(--bia)", fill: "var(--bia)" }} d="M36 6h.1M40 10h.1M37 13h.1M42 15h.1M40 19h.1" />
            <path style={{ stroke: "var(--bia)" }} d="M15 32h10" />
          </g>
        </symbol>
        <symbol id="ps-mag" viewBox="0 0 32 32">
          <path d="M6 5h14l6 6v16H6z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M20 5v6h6M10 15h12M10 19h12M10 23h7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="ps-page" viewBox="0 0 24 24">
          <path d="M6 3h9l4 4v14H6z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M9 12h7M9 16h5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </symbol>
        <symbol id="ps-zoom" viewBox="0 0 24 24">
          <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path d="M15.5 15.5L20 20M10.5 7.5v6M7.5 10.5h6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </symbol>
        <symbol id="sp-mail" viewBox="0 0 32 32">
          <rect x="4" y="7" width="24" height="18" rx="3" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path d="M5 9l11 8 11-8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="sp-atom" viewBox="0 0 32 32">
          <circle cx="16" cy="16" r="2.6" fill="currentColor" />
          <ellipse cx="16" cy="16" rx="13" ry="5.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <ellipse cx="16" cy="16" rx="13" ry="5.2" transform="rotate(60 16 16)" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <ellipse cx="16" cy="16" rx="13" ry="5.2" transform="rotate(-60 16 16)" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </symbol>
        <symbol id="sp-journal" viewBox="0 0 32 32">
          <path d="M7 5h15a3 3 0 0 1 3 3v19H10a3 3 0 0 1-3-3zM7 24a3 3 0 0 1 3-3h15M12 10h8M12 14h6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="sp-people" viewBox="0 0 32 32">
          <circle cx="12" cy="11" r="4" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="22" cy="12" r="3" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path d="M4 26c1-5 4-8 8-8s7 3 8 8M19 19.5c.9-.4 1.9-.6 3-.6 3 0 5 2.4 6 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </symbol>
      </defs>
    </svg>
  );
}
