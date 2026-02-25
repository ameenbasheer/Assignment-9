let contacts = [];

async function loadContacts() {
    try {
        const response = await fetch("contacts.json");
        const data = await response.json();

        if (!localStorage.getItem("contacts")) {
            localStorage.setItem("contacts", JSON.stringify(data));
        }

        contacts = JSON.parse(localStorage.getItem("contacts"));
        displayContacts(contacts);

    } catch (error) {
        console.error("Error loading contacts:", error);
    }
}

function displayContacts(contactArray) {
    const list = document.getElementById("contactList");
    list.innerHTML = "";

    contactArray.forEach(contact => {
        const li = document.createElement("li");
        li.className = "list-group-item d-flex justify-content-between align-items-center";

        li.innerHTML = `
      <div>
        <strong>${contact.name}</strong><br>
        <small>${contact.phone}</small>
      </div>
      <div>
        <button class="btn btn-sm btn-warning me-2"
          onclick="editContact(${contact.id})">Edit</button>
        <button class="btn btn-sm btn-danger"
          onclick="deleteContact(${contact.id})">Delete</button>
      </div>
    `;

        list.appendChild(li);
    });
}

function addContact() {
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();

    if (!name || !phone) {
        alert("Please fill all fields");
        return;
    }

    const newContact = {
        id: Date.now(),
        name,
        phone
    };

    contacts.push(newContact);
    localStorage.setItem("contacts", JSON.stringify(contacts));
    displayContacts(contacts);

    document.getElementById("name").value = "";
    document.getElementById("phone").value = "";
}

function deleteContact(id) {
    contacts = contacts.filter(contact => contact.id !== id);
    localStorage.setItem("contacts", JSON.stringify(contacts));
    displayContacts(contacts);
}

function editContact(id) {
    const contact = contacts.find(c => c.id === id);

    const newName = prompt("Enter new name:", contact.name);
    const newPhone = prompt("Enter new phone:", contact.phone);

    if (newName && newPhone) {
        contact.name = newName;
        contact.phone = newPhone;

        localStorage.setItem("contacts", JSON.stringify(contacts));
        displayContacts(contacts);
    }
}

function searchContact() {
    const searchValue = document.getElementById("search").value.toLowerCase();

    const filtered = contacts.filter(contact =>
        contact.name.toLowerCase().includes(searchValue) ||
        contact.phone.includes(searchValue)
    );

    displayContacts(filtered);
}

loadContacts();