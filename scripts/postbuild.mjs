// Static export writes the locale pages to out/fa/ and out/en/.
// Copy the Persian (default) page to the root so "/" serves the site.
import { copyFile } from "node:fs/promises";

try {
  await copyFile("out/fa/index.html", "out/index.html");
  console.log("postbuild: copied out/fa/index.html → out/index.html");
} catch (err) {
  console.warn("postbuild: root index.html not created:", err.message);
}
