const { addMissingColumns, runStep, tableExists } = require("./00_helpers");

/**
 * Adds the forwarded exchange reference to the exchanges table.
 *
 * @param {import("sqlite3").Database} database
 * @returns {Promise<void>}
 */
async function runMigration(database) {
    await runStep(database, "06_add_forward_id", async () => {
        if (await tableExists(database, "exchanges")) {
            await addMissingColumns(database, "exchanges", [["forward_exchange_id", "INTEGER"]]);
        }
    });
}

module.exports = { run: runMigration };