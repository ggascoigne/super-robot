import { execSync } from "child_process";

// Package and version data extracted from HTML block
const packages = [
  { package: "backslash", version: "0.2.1" },
  { package: "chalk-template", version: "1.1.1" },
  { package: "supports-hyperlinks", version: "4.1.1" },
  { package: "has-ansi", version: "6.0.1" },
  { package: "simple-swizzle", version: "0.2.3" },
  { package: "color-string", version: "2.1.1" },
  { package: "error-ex", version: "1.3.3" },
  { package: "color-name", version: "2.0.1" },
  { package: "is-arrayish", version: "0.3.3" },
  { package: "slice-ansi", version: "7.1.1" },
  { package: "color-convert", version: "3.1.1" },
  { package: "wrap-ansi", version: "9.0.1" },
  { package: "ansi-regex", version: "6.2.1" },
  { package: "supports-color", version: "10.2.1" },
  { package: "strip-ansi", version: "7.1.1" },
  { package: "chalk", version: "5.6.1" },
  { package: "debug", version: "4.4.2" },
  { package: "ansi-styles", version: "6.2.2" },
];

/**
 * Runs 'pnpm why -r <pkg>' and returns a summary of installed versions.
 * @param {string} pkg - The package name to check.
 * @returns {string[]} - Array of installed versions found in the output.
 */
function getInstalledVersions(pkg: string) {
  try {
    //    const output = execSync(`pnpm why -r ${pkg}`, {
    const output = execSync(`npm ls ${pkg}`, {
      encoding: "utf8",
      maxBuffer: 10 * 1024 * 1024,
    });
    // const regex = new RegExp(`[├─┬│└─ ]*?\\s${pkg} (\\d+\\.\\d+\\.\\d+)`, "g");
    const regex = new RegExp(`[├─┬│└─ ]*?\\s${pkg}@(\\d+\\.\\d+\\.\\d+)`, "g");
    const matches = [...output.matchAll(regex)].map((m) => m[1]);
    return Array.from(new Set([...matches]));
  } catch (err) {
    console.error("Error running pnpm why:", err);
    return [];
  }
}

// const pkgArg = process.argv[2];
// if (!pkgArg) {
//   console.error("Usage: node index.js <package-name>");
//   process.exit(1);
// }
// getInstalledVersions(pkgArg)
//   .sort()
//   .forEach((i) => console.log(i));

for (const { package: pkg, version } of packages) {
  const installedVersions = getInstalledVersions(pkg).sort();
  const isInstalled = installedVersions.includes(version);
  console.log(
    `${isInstalled ? "❌" : "✅"} ${pkg} (expected: ${version}, installed: ${
      installedVersions.length ? installedVersions.join(", ") : "none"
    })`
  );
}
