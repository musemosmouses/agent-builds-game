// Agent Builds a Game — entrypoint for the make.fun post-x bounty.
//
// The whole job of this program is to carry the entry's POST.json from the
// repository checkout into the grader's output folder. Nothing else happens
// here: no network, no clock reads, no writes outside the output folder, and
// the same input always produces the same bytes in the output.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Where the checkout lives, and where the grader wants the result.
const checkoutDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

// Make sure the output folder exists, then hand over the post file.
mkdirSync(outDir, { recursive: true });
copyFileSync(join(checkoutDir, "POST.json"), join(outDir, "POST.json"));

