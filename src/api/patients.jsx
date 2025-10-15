const API_URL = "https://jsonplaceholder.typicode.com/users";

function deriveAgeFromId(id) {
  return ((id * 7) % 61) + 20;
}

export async function fetchPatients() {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error("Failed to fetch users");
  const users = await res.json();

  const patients = users.map((u) => ({
    id: u.id,
    name: u.name,
    age: deriveAgeFromId(u.id),
    contact: u.phone,
    email: u.email,
    address: `${u.address.suite}, ${u.address.street}, ${u.address.city}`,
    notes: `Company: ${u.company?.name || "N/A"}`,
  }));
  return patients;
}
