// App Store, Google Play and Web App badges, shared by the hero and the footer
const APP = "https://app.crestapp.ng";
export const BADGES = [
  {
    small: "Download on the",
    big: "App Store",
    href: "https://apps.apple.com/app/id6829081211",
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="#fff" aria-hidden="true">
        <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
      </svg>
    ),
  },
  {
    small: "GET IT ON",
    big: "Google Play",
    href: "https://play.google.com/store/apps/details?id=com.techmogol.crestapp",
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
        <path d="M4 2.8v18.4L14.2 12z" fill="#00d7fe" />
        <path d="M4 2.8L16.6 9.6 14.2 12z" fill="#00f076" />
        <path d="M4 21.2L16.6 14.4 14.2 12z" fill="#ff3a44" />
        <path d="M16.6 9.6l3.6 2.4-3.6 2.4-2.4-2.4z" fill="#ffd400" />
      </svg>
    ),
  },
  {
    small: "Open the",
    big: "Web App",
    href: APP,
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" />
        <path d="M2.5 12h19M12 2.5c2.6 2.6 4 5.8 4 9.5s-1.4 6.9-4 9.5c-2.6-2.6-4-5.8-4-9.5s1.4-6.9 4-9.5z" />
      </svg>
    ),
  },
];
