import { SQLDatabase } from "encore.dev/storage/sqldb";

export default new SQLDatabase("wear", {
  migrations: "./migrations",
});
