
// Veterinary Management - Appointment CRUD
const API_URL = "http://localhost:3000/appointments";
const tableAppointments = document.getElementById("tableAppointments");
const appointmentForm = document.getElementById("appointmentForm");


// Load appointments from API and render table
async function loadAppointments() {
    const res = await fetch(API_URL);
    const data = await res.json();
    tableAppointments.innerHTML = "";
    data.forEach(a => {
        tableAppointments.innerHTML += `
            <tr>
                <td>${a.id_appointment}</td>
                <td>${a.client}</td>
                <td>${a.pet}</td>
                <td>${a.appointment_date}</td>
                <td>${a.service}</td>
                <td>${a.status}</td>
                <td>
                    <button class='btn btn-warning btn-sm' onclick='editAppointment(${a.id_appointment})'>Edit</button>
                    <button class='btn btn-danger btn-sm' onclick='deleteAppointment(${a.id_appointment})'>Delete</button>
                </td>
            </tr>
        `;
    });
}


// Save or update appointment
appointmentForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const appointment = {
        id_client: document.getElementById("id_client").value,
        pet_name: document.getElementById("pet_name").value,
        appointment_date: document.getElementById("appointment_date").value,
        service: document.getElementById("service").value,
        status: document.getElementById("status").value
    };
    const id_appointment = document.getElementById("id_appointment").value;
    if (id_appointment) {
        // UPDATE
        await fetch(`${API_URL}/${id_appointment}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(appointment)
        });
    } else {
        // CREATE
        await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(appointment)
        });
    }
    appointmentForm.reset();
    loadAppointments();
});


// Edit appointment
window.editAppointment = async (id) => {
    const res = await fetch(`${API_URL}/${id}`);
    const a = await res.json();
    document.getElementById("id_appointment").value = a.id_appointment;
    document.getElementById("id_client").value = a.id_client;
    document.getElementById("pet_name").value = a.pet_name;
    document.getElementById("appointment_date").value = a.appointment_date.split("T")[0];
    document.getElementById("service").value = a.service;
    document.getElementById("status").value = a.status;
};


// Delete appointment
window.deleteAppointment = async (id) => {
    if (confirm("Are you sure you want to delete this appointment?")) {
        await fetch(`${API_URL}/${id}`, { method: "DELETE" });
        loadAppointments();
    }
};


// Initialize
loadAppointments();
