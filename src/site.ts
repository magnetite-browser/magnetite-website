// Every project fact the pages use lives here, so a change is made once.

/** GitHub "owner/repo"; every GitHub link and the Homebrew tap derive from it. */
export const GITHUB_REPO = "magnetite-browser/magnetite";

/** Branch the "view file" links point at. */
export const DEFAULT_BRANCH = "main";

/**
 * The release the pages link to until GitHub has told this server the latest
 * one (src/github.ts), which it does within seconds of a start: only seen if
 * GitHub cannot be reached then. Without the "v"; null would mean "no release yet".
 * It has to be a release with a package for every platform marked `ready` below.
 */
export const FALLBACK_VERSION: string | null = "0.0.32";

/** Where to report vulnerabilities; same value as in SECURITY.md. */
export const SECURITY_CONTACT = "security@magnetitebrowser.org";

/**
 * Who provides this website and publishes Magnetite (imprint, privacy
 * policy): the company's own details, as on https://www.stack-forge.eu/en/imprint.
 */
export const LEGAL = {
  entity: "StackForge UG (haftungsbeschränkt)",
  website: "https://www.stack-forge.eu",
  representedBy: "Tobias Sittenauer and Manuel Stingl, managing directors",
  street: "Bergstraße 4",
  city: "84107 Weihmichl",
  country: "Germany",
  email: "hallo@stack-forge.eu",
  phone: "+49 (0) 156 797 670 00",
  /** For questions about personal data and for exercising GDPR rights. */
  privacyEmail: "privacy@stack-forge.eu",
  registerCourt: "Amtsgericht Landshut",
  registerNumber: "HRB 15051",
  vatId: "DE458158604",
  /** The data protection authority responsible for the company. */
  authority: "Bayerisches Landesamt für Datenschutzaufsicht",
} as const;

/** Where this site runs and how long its server logs are kept, for the privacy policy. */
export const HOSTING = {
  location: "Germany",
  logRetention: "14 days",
} as const;

/**
 * Visitor statistics: our own Umami server, the one script the pages load
 * from another origin (layouts/Base.astro, privacy policy). The
 * Content-Security-Policy (csp.ts) and scripts/check-links.mjs name it too.
 */
export const STATS = {
  origin: "https://umami.stack-forge.cloud",
  script: "https://umami.stack-forge.cloud/umami",
  websiteId: "01c72990-0a5f-4c32-9cdb-b3f359a90be0",
} as const;

/** Node.js major version a source build needs (README.md, "Building from source"). */
export const NODE_VERSION = 22;

const [owner] = GITHUB_REPO.split("/");
const repoUrl = `https://github.com/${GITHUB_REPO}`;

/** This website's own repository. */
export const WEBSITE_REPO = `https://github.com/${owner}/magnetite-website`;

/** Links into the browser's repository. */
export const repo = {
  url: repoUrl,
  releases: `${repoUrl}/releases`,
  issues: `${repoUrl}/issues`,
  file: (path: string) => `${repoUrl}/blob/${DEFAULT_BRANCH}/${path}`,
};

/** Magnetite's free sync server and the repository of magnetite-sync (ADR-0008). */
export const SYNC = {
  url: "https://sync.magnetitebrowser.org",
  host: "sync.magnetitebrowser.org",
  repo: "https://github.com/magnetite-browser/magnetite-sync",
  hosting: "Hetzner Online GmbH, Industriestr. 25, 91710 Gunzenhausen, Germany",
  backupDays: 14,
};

export const docs = {
  readme: repo.file("README.md"),
  building: `${repo.file("README.md")}#building-from-source`,
  contributing: repo.file("CONTRIBUTING.md"),
  security: repo.file("SECURITY.md"),
  securityRules: repo.file("docs/design/security.md"),
  license: repo.file("LICENSE"),
  licenseAdr: repo.file("docs/adr/0006-license.md"),
  notices: repo.file("THIRD_PARTY_NOTICES.md"),
  syncAdr: repo.file("docs/adr/0005-sync.md"),
  syncServer: `${SYNC.repo}#readme`,
  syncPublic: `${SYNC.repo}/blob/${DEFAULT_BRANCH}/docs/public-instance.md`,
  linux: repo.file("packaging/linux/README.md"),
  specs: repo.file("docs/spec/README.md"),
};

export const EUPL_TEXTS = "https://interoperable-europe.ec.europa.eu/collection/eupl/eupl-text-eupl-12";

/**
 * How far along Magnetite is: the badge on the download card and the
 * sentences under its title.
 */
export const STAGE = {
  name: "Beta",
  expect:
    "Magnetite is in beta: expect rough edges and breaking changes. It is used daily on macOS with Apple silicon; the other packages are less tested.",
  updates: "Magnetite updates itself from GitHub Releases.",
  /** The packages besides macOS on Apple silicon, the one Magnetite is developed and used on daily. */
  lessTested: "Intel Macs, Linux and Windows",
} as const;

/** Homebrew cask from the project's own tap (magnetite-browser/homebrew-magnetite). */
export const BREW_INSTALL = `brew install --cask ${owner}/magnetite/magnetite`;

export type Platform = {
  id: string;
  os: "macOS" | "Linux" | "Windows";
  arch: string;
  /** Release asset name for a version, as scripts/release produces it. */
  asset: (version: string) => string;
  /** How far along the package is; the home page's first screen groups the systems by it. */
  status: "Available" | "Coming soon";
  /** Releases carry a package for it; lights the status dot on the home page. */
  ready: boolean;
  requirements: string;
  /** What to know before installing it, as a sentence. */
  note?: string;
};

/** Linux CPUs by their name in release files, as the pages label them. */
export const LINUX_ARCHS = { x86_64: "x86_64", aarch64: "ARM64" } as const;
export type LinuxArch = keyof typeof LINUX_ARCHS;

export type LinuxFormat = "rpm" | "deb" | "AppImage" | "tar.gz";

/** A Linux release file, as scripts/linux-packages.sh, linux-appimage.sh and build.sh name it. */
export const linuxAsset = (version: string, arch: LinuxArch, format: LinuxFormat): string =>
  `magnetite-${version}-linux-${arch}.${format}`;

/** Direct link to a Linux release file, or null while there is no release. */
export const linuxDownloadUrl = (version: string | null, arch: LinuxArch, format: LinuxFormat): string | null =>
  version === null ? null : `${repo.releases}/download/v${version}/${linuxAsset(version, arch, format)}`;

const LINUX_REQUIREMENTS = "GTK 3, NSS, ALSA, GBM and the usual Chromium libraries";

/** Magnetite's dnf and apt repository (ADR-0011 in the browser's repository). */
export const PACKAGE_REPO = "https://packages.magnetitebrowser.org";

/**
 * Adding the package repository by hand. The commands write the same key and
 * repository files that the rpm and deb install (packaging/linux/ in the
 * browser's repository), byte for byte, so the package later takes them over
 * unchanged.
 */
export const LINUX_REPOS = [
  {
    format: "rpm",
    manager: "dnf",
    systems: "Fedora, RHEL and their relatives",
    install: `sudo curl -fsSLo /etc/pki/rpm-gpg/RPM-GPG-KEY-magnetite \\
  ${PACKAGE_REPO}/repo-key.asc
sudo tee /etc/yum.repos.d/magnetite.repo >/dev/null <<'EOF'
[magnetite]
name=Magnetite
baseurl=${PACKAGE_REPO}/rpm/
enabled=1
# Fedora's default (False) would fail every dnf run while our host is down.
skip_if_unavailable=True
gpgcheck=1
repo_gpgcheck=1
gpgkey=file:///etc/pki/rpm-gpg/RPM-GPG-KEY-magnetite
EOF
sudo dnf install magnetite`,
  },
  {
    format: "deb",
    manager: "apt",
    systems: "Debian, Ubuntu and their relatives",
    install: `sudo curl -fsSLo /usr/share/keyrings/magnetite.asc \\
  ${PACKAGE_REPO}/repo-key.asc
sudo tee /etc/apt/sources.list.d/magnetite.sources >/dev/null <<'EOF'
Types: deb
URIs: ${PACKAGE_REPO}/deb/
Suites: ./
Signed-By: /usr/share/keyrings/magnetite.asc
EOF
sudo apt update && sudo apt install magnetite`,
  },
] as const;

export const PLATFORMS: readonly Platform[] = [
  {
    id: "macos-aarch64",
    os: "macOS",
    arch: "Apple silicon",
    asset: (v) => `Magnetite-${v}-macos-aarch64.zip`,
    status: "Available",
    ready: true,
    requirements: "macOS 13 Ventura or later",
  },
  {
    id: "macos-x86_64",
    os: "macOS",
    arch: "Intel",
    asset: (v) => `Magnetite-${v}-macos-x86_64.zip`,
    status: "Available",
    ready: true,
    requirements: "macOS 13 Ventura or later",
  },
  {
    id: "linux-x86_64",
    os: "Linux",
    arch: "x86_64",
    asset: (v) => linuxAsset(v, "x86_64", "AppImage"),
    status: "Available",
    ready: true,
    requirements: LINUX_REQUIREMENTS,
  },
  {
    id: "linux-aarch64",
    os: "Linux",
    arch: "ARM64",
    asset: (v) => linuxAsset(v, "aarch64", "AppImage"),
    status: "Available",
    ready: true,
    requirements: LINUX_REQUIREMENTS,
  },
  {
    id: "windows-x86_64",
    os: "Windows",
    arch: "x86_64",
    asset: (v) => `Magnetite-${v}-windows-x86_64-setup.exe`,
    status: "Available",
    ready: true,
    requirements: "Windows 10 or newer",
    note: "The installer is not signed yet, so Windows warns before it starts.",
  },
  {
    id: "windows-aarch64",
    os: "Windows",
    arch: "ARM64",
    asset: (v) => `Magnetite-${v}-windows-aarch64-setup.exe`,
    status: "Available",
    ready: true,
    requirements: "Windows 10 or newer",
    note: "The installer is not signed yet, so Windows warns before it starts.",
  },
];

/** The systems whose packages have a status, as one phrase: "macOS, Linux and Windows". */
export const systems = (status: Platform["status"]): string =>
  new Intl.ListFormat("en-GB").format(new Set(PLATFORMS.filter((p) => p.status === status).map((p) => p.os)));

export type MobileApp = {
  os: string;
  devices: string;
  /** App Store listing once the app is out; without one it is still coming soon. */
  appStore?: string;
};

/** The apps for phones and tablets. */
export const MOBILE: readonly MobileApp[] = [
  { os: "iOS and iPadOS", devices: "iPhone and iPad", appStore: "https://apps.apple.com/app/id6837033710" },
  { os: "Android", devices: "Android phones and tablets" },
];

/** Where each mobile app stands, as sentences for page text. */
export const mobileStatus = MOBILE.map(
  (m) => `The app for ${m.devices} is ${m.appStore ? "on the App Store" : "coming soon"}.`,
).join(" ");

/** Direct link to a platform's file in a release (`latestVersion()` in github.ts), or null while there is none for it. */
export const downloadUrl = (p: Platform, version: string | null): string | null =>
  version === null || !p.ready ? null : `${repo.releases}/download/v${version}/${p.asset(version)}`;
