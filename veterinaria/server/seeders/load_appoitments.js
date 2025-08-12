/* Loads appointments into the database */
import fs from 'fs'; // Allows reading files
import path from 'path'; // Shows the current path
import csv from 'csv-parser';
import { pool } from "../connection_db.js";


export async function loadAppointmentsToDatabase() {

    const filePath = path.resolve('server/data/03_appointments.csv');
    const appointments = [];

    return new Promise((resolve, reject) => {
        fs.createReadStream(filePath)
            .pipe(csv())
            .on("data", (row) => {
                appointments.push([
                    row.id_appointment,
                    row.id_client,
                    row.id_pet,
                    row.appointment_date,
                    row.service,
                    row.status
                ]);
            })
            .on('end', async () => {
                try {
                    const sql = 'INSERT INTO appointments (id_appointment, id_client, id_pet, appointment_date, service, status) VALUES ?';
                    const [result] = await pool.query(sql, [appointments]);

                    console.log(`✅ Inserted ${result.affectedRows} appointments.`);
                    resolve(); // Termina exitosamente
                } catch (error) {
                    console.error('❌ Error inserting appointments:', error.message);
                    reject(error);
                }
            })
            .on('error', (err) => {
                console.error('❌ Error reading appointments CSV file:', err.message);
                reject(err);
            });
    });
}