import cors from "cors";
import express from "express";
import { pool } from "./conexion_db.js";

const app = express();
app.use(cors()); // Allows the backend to be consumed by a frontend application
app.use(express.json()); // Automatically parses JSON bodies for POST and PUT requests

// CRUD for appointments
app.get('/appointments', async (req, res) => {
    try {
        const [rows] = await pool.query(`
        SELECT 
            a.id_appointment,
            a.appointment_date,
            a.service,
            a.status,
            c.name AS client,
            p.name AS pet,
            p.species,
            p.breed
        FROM appointments a
        LEFT JOIN clients c ON a.id_client = c.id_client
        LEFT JOIN pets p ON a.id_pet = p.id_pet
        `);
        res.json(rows);
    } catch (error) {
        res.status(500).json({
            status: 'error',
            endpoint: req.originalUrl,
            method: req.method,
            message: error.message
        });
    }
});

app.get('/appointments/:id_appointment', async (req, res) => {
    try {
        const { id_appointment } = req.params;
        const [rows] = await pool.query(`
        SELECT 
            a.id_appointment,
            a.appointment_date,
            a.service,
            a.status,
            c.name AS client,
            p.name AS pet,
            p.species,
            p.breed
        FROM appointments a
        LEFT JOIN clients c ON a.id_client = c.id_client
        LEFT JOIN pets p ON a.id_pet = p.id_pet
        WHERE a.id_appointment = ?
        `, [id_appointment]);
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({
            status: 'error',
            endpoint: req.originalUrl,
            method: req.method,
            message: error.message
        });
    }
});

app.post('/appointments', async (req, res) => {
    try {
        const {
            id_client,
            id_pet,
            appointment_date,
            service,
            status
        } = req.body;
        const query = `
        INSERT INTO appointments 
        (id_client, id_pet, appointment_date, service, status)
        VALUES (?, ?, ?, ?, ?)
        `;
        const values = [
            id_client,
            id_pet,
            appointment_date,
            service,
            status
        ];
        const [result] = await pool.query(query, values);
        res.status(201).json({
            message: "Appointment created successfully"
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            endpoint: req.originalUrl,
            method: req.method,
            message: error.message
        });
    }
});

app.put('/appointments/:id_appointment', async (req, res) => {
    try {
        const { id_appointment } = req.params;
        const {
            id_client,
            id_pet,
            appointment_date,
            service,
            status
        } = req.body;
        const query = `
        UPDATE appointments SET 
            id_client = ?,
            id_pet = ?,
            appointment_date = ?,
            service = ?,
            status = ?
        WHERE id_appointment = ?
        `;
        const values = [
            id_client,
            id_pet,
            appointment_date,
            service,
            status,
            id_appointment
        ];
        const [result] = await pool.query(query, values);
        if (result.affectedRows != 0) {
            return res.json({ message: "Appointment updated" });
        }
    } catch (error) {
        res.status(500).json({
            status: 'error',
            endpoint: req.originalUrl,
            method: req.method,
            message: error.message
        });
    }
});

app.delete('/appointments/:id_appointment', async (req, res) => {
    try {
        const { id_appointment } = req.params;
        const query = `
        DELETE FROM appointments WHERE id_appointment = ?
        `;
        const values = [id_appointment];
        const [result] = await pool.query(query, values);
        if (result.affectedRows != 0) {
            return res.json({ message: "Appointment deleted" });
        }
    } catch (error) {
        res.status(500).json({
            status: 'error',
            endpoint: req.originalUrl,
            method: req.method,
            message: error.message
        });
    }
});

// Get all appointments for a client
app.get('/appointments/client/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const [rows] = await pool.query(`
            SELECT 
                a.id_appointment,
                a.appointment_date,
                a.service,
                a.status,
                p.name AS pet
            FROM appointments a
            LEFT JOIN pets p ON a.id_pet = p.id_pet
            WHERE a.id_client = ?
        `, [id]);
        res.json(rows);
    } catch (error) {
        res.status(500).json({
            status: 'error',
            endpoint: req.originalUrl,
            method: req.method,
            message: error.message
        });
    }
});

// Get all pets for a client
app.get('/pets/client/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const [rows] = await pool.query(`
            SELECT 
                p.id_pet,
                p.name,
                p.species,
                p.breed,
                p.birth_year
            FROM pets p
            WHERE p.owner_id = ?
        `, [id]);
        res.json(rows);
    } catch (error) {
        res.status(500).json({
            status: 'error',
            endpoint: req.originalUrl,
            method: req.method,
            message: error.message
        });
    }
});

// Get all scheduled appointments
app.get('/appointments/scheduled', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT 
                a.id_appointment,
                a.appointment_date,
                a.service,
                a.status,
                c.name AS client,
                p.name AS pet
            FROM appointments a
            LEFT JOIN clients c ON a.id_client = c.id_client
            LEFT JOIN pets p ON a.id_pet = p.id_pet
            WHERE a.status = 'scheduled'
        `);
        res.json(rows);
    } catch (error) {
        res.status(500).json({
            status: 'error',
            endpoint: req.originalUrl,
            method: req.method,
            message: error.message
        });
    }
});

// Get appointment history for a pet
app.get('/appointments/history/:id_pet', async (req, res) => {
    try {
        const { id_pet } = req.params;
        const [rows] = await pool.query(`
            SELECT 
                a.id_appointment,
                a.appointment_date,
                a.service,
                a.status,
                c.name AS client
            FROM appointments a
            LEFT JOIN clients c ON a.id_client = c.id_client
            WHERE a.id_pet = ?
            ORDER BY a.appointment_date DESC
        `, [id_pet]);
        res.json(rows);
    } catch (error) {
        res.status(500).json({
            status: 'error',
            endpoint: req.originalUrl,
            method: req.method,
            message: error.message
        });
    }
});

// Start server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});