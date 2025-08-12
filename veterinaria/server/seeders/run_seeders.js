import { loadPetsToDatabase } from "./load_pets.js";
import { loadAppointmentsToDatabase } from "./load_appoitments.js";
import { loadClientsToDatabase } from "./load_clients.js";

(async () => {
    try {
        console.log('Starting seeders...');

        await loadClientsToDatabase();
        await loadPetsToDatabase();
        await loadAppointmentsToDatabase();

        console.log('✅ All seeders executed successfully.');
    } catch (error) {
        console.error('❌ Error running seeders:', error.message);
    } finally {
        process.exit();
    }
})();