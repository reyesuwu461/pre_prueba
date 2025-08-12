/* Loads pets into the database */
import fs from 'fs'; // Allows reading files
import path from 'path'; // Shows the current path
import csv from 'csv-parser';
import { pool } from "../connection_db.js";


export async function loadPetsToDatabase() {

    const filePath = path.resolve('server/data/02_pets.csv');
    const pets = [];

    return new Promise((resolve, reject) => {
        fs.createReadStream(filePath)
            .pipe(csv())
            .on("data", (row) => {
                pets.push([
                    row.id_pet,
                    row.name.trim(),
                    row.species,
                    row.breed,
                    row.birth_year,
                    row.owner_id
                ]);
            })
            .on('end', async () => {
                try {
                    const sql = 'INSERT INTO pets (id_pet, name, species, breed, birth_year, owner_id) VALUES ?';
                    const [result] = await pool.query(sql, [pets]);

                    console.log(`✅ Inserted ${result.affectedRows} pets.`);
                    resolve();
                } catch (error) {
                    console.error('❌ Error inserting pets:', error.message);
                    reject(error);
                }
            })
            .on('error', (err) => {
                console.error('❌ Error reading pets CSV file:', err.message);
                reject(err);
            });
    });
}