import { db, pool } from "../src/db";
import { installNewRoutes } from "../src/db/install-new-routes";
import { isNewRouteSlug } from "../src/validations/new-route-content";

async function main() {
  const [slug, ...extra] = process.argv.slice(2);
  if (extra.length || (slug !== undefined && !isNewRouteSlug(slug)))
    throw new Error("Pass one recognized CMS page slug or no arguments.");
  if (slug !== undefined && isNewRouteSlug(slug)) {
    await installNewRoutes(db, slug);
    console.log(`CMS page / ${slug} is ready.`);
  } else {
    await installNewRoutes(db);
    console.log("New CMS pages and navigation links are ready.");
  }
}

main()
  .catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(() => pool.end());
