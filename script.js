const $ = (id) => document.getElementById(id);
const read = (key) => { try { return JSON.parse(localStorage.getItem(key) || "[]"); } catch { return []; } };
const save = (key, data) => localStorage.setItem(key, JSON.stringify(data));
let patients = read("carepoint_patients");
let appointments = read("carepoint_appointments");

function toast(message) {
  const el = $("toast"); el.textContent = message; el.classList.add("show");
  clearTimeout(window.toastTimer); window.toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}
function renderPatients() {
  $("patientCount").textContent = patients.length;
  $("patientRows").innerHTML = patients.length ? patients.slice().reverse().map(p =>
    `<tr><td><b>${escapeHtml(p.name)}</b></td><td>${escapeHtml(p.age)} / ${escapeHtml(p.gender)}</td><td>${escapeHtml(p.phone)}</td><td>${p.id}</td></tr>`
  ).join("") : '<tr class="empty"><td colspan="4">No patients registered yet.</td></tr>';
}
function renderAppointments() {
  $("appointmentCount").textContent = appointments.length;
  $("appointmentRows").innerHTML = appointments.length ? appointments.slice().reverse().map(a =>
    `<tr><td><b>${escapeHtml(a.patient)}</b></td><td>${escapeHtml(a.doctor)}</td><td>${escapeHtml(a.date)} · ${escapeHtml(a.time)}</td><td><span class="available">Booked</span></td></tr>`
  ).join("") : '<tr class="empty"><td colspan="4">No appointments booked yet.</td></tr>';
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
$("patientForm").addEventListener("submit", (event) => {
  event.preventDefault(); const data = Object.fromEntries(new FormData(event.currentTarget));
  data.id = "CP" + String(Date.now()).slice(-6);
  patients.push(data); save("carepoint_patients", patients); event.currentTarget.reset(); renderPatients();
  toast("Patient registered successfully.");
});
$("appointmentForm").addEventListener("submit", (event) => {
  event.preventDefault(); const data = Object.fromEntries(new FormData(event.currentTarget));
  if (data.date < new Date().toISOString().slice(0,10)) { toast("Please choose today or a future date."); return; }
  appointments.push(data); save("carepoint_appointments", appointments); event.currentTarget.reset(); renderAppointments();
  toast("Appointment booked successfully.");
});
$("appointmentForm").elements.date.min = new Date().toISOString().slice(0,10);
renderPatients(); renderAppointments();
