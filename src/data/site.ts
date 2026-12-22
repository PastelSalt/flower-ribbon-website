// One place for every address and number the pages show.
const repoUrl = "https://github.com/PastelSalt/flower-ribbon";
// The released version. The download link is built from it, so publish that GitHub release first.
const appVersion = "1.2.0";

export const site = {
  name: "Flower Ribbon",
  tagline: "Free steganography tool",
  url: "https://flower-ribbon.vercel.app/",
  makerName: "Moeko Works",
  email: "zoletakyle.1111@gmail.com",
  makerUrl: "https://moekoworks.vercel.app/",
  repoUrl,
  // The portable zip itself: GitHub sends it as a file, so the browser downloads it and stays on the page.
  downloadUrl: `${repoUrl}/releases/download/v${appVersion}/flower-ribbon-v${appVersion}-win64-portable.zip`,
  releasesUrl: "https://github.com/PastelSalt/flower-ribbon/releases",
  issuesUrl: "https://github.com/PastelSalt/flower-ribbon/issues",
  appVersion,
  requirements: "Windows 10 or 11, 64-bit, with the Microsoft WebView2 runtime (already on Windows 11 and most updated Windows 10 PCs).",
  description:
    "Flower Ribbon hides private files inside an ordinary photo, locked with a password. Free, offline and portable for Windows. Made by Moeko Works.",
};

export const nav = [
  { href: "/#method", label: "The method" },
  { href: "/#how", label: "How it works" },
  { href: "/#gallery", label: "Gallery" },
  { href: "/#faq", label: "Questions" },
  { href: "/technical", label: "Technical" },
];

export const legalUpdated = "22 December 2026";

export const legalPages = [
  { href: "/terms", label: "Terms of use" },
  { href: "/privacy", label: "Privacy policy" },
  { href: "/licences", label: "Licences" },
];
