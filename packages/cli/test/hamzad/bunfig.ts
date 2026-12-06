import { mkdtempSync, readFileSync, writeFileSync } from "node:fs"
import os from "node:os"
import path from "node:path"

// The package's bunfig.toml names Hamzad's brand preload by a path relative to the package, and Bun reads a
// preload's relative path from the directory the process starts in. Upstream's tests that start the CLI in a
// temporary directory pass that config explicitly, so they take this copy of it, with each relative path made
// absolute; everything else in it stays as it is.
export function bunfig(packageDir: string) {
  const text = readFileSync(path.join(packageDir, "bunfig.toml"), "utf8").replaceAll(
    /"(\.\.?\/[^"]+)"/g,
    (_, file: string) => JSON.stringify(path.resolve(packageDir, file)),
  )
  const target = path.join(mkdtempSync(path.join(os.tmpdir(), "hamzad-bunfig-")), "bunfig.toml")
  writeFileSync(target, text)
  return target
}
