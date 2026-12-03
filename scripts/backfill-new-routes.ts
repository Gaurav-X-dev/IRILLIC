import { db, pool } from "../src/db";
import { installNewRoutes } from "../src/db/install-new-routes";

installNewRoutes(db)
  .then(() => console.log("New CMS pages and navigation links are ready."))
  .catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(() => pool.end());
