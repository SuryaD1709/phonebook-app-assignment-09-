

let apiUrl = "http://localhost:3000/contacts";

let contactList = document.getElementById("contactList");


// display contacts
async function getContacts() {

    contactList.innerHTML = "";

    try {

        let response = await fetch(apiUrl);

        let data = await response.json();

        data.forEach((contact) => {

            let div = document.createElement("div");

            div.classList.add("contact");

            div.innerHTML = `
                <h3>${contact.name}</h3>
                <p>${contact.phone}</p>

                <button onclick="editContact(${contact.id}, '${contact.name}', '${contact.phone}')">
                    Edit
                </button>

                <button onclick="deleteContact(${contact.id})">
                    Delete
                </button>
            `;

            contactList.appendChild(div);

        });

    } catch (error) {

        console.log("Error fetching contacts");

    }

}


// add contact
async function addContact() {

    let name = document.getElementById("name").value;

    let phone = document.getElementById("phone").value;

    if(name === "" || phone === ""){

        alert("Please fill all fields");

        return;
    }

    let newContact = {
        name: name,
        phone: phone
    };

    try {

        await fetch(apiUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newContact)
        });

        getContacts();

        document.getElementById("name").value = "";
        document.getElementById("phone").value = "";

    } catch (error) {

        console.log("Error adding contact");

    }

}


// delete contact
async function deleteContact(id) {

    try {

        await fetch(`${apiUrl}/${id}`, {
            method: "DELETE"
        });

        getContacts();

    } catch (error) {

        console.log("Delete error");

    }

}


// update contact
async function editContact(id, oldName, oldPhone) {

    let newName = prompt("Enter new name", oldName);

    let newPhone = prompt("Enter new phone", oldPhone);

    let updatedContact = {
        name: newName,
        phone: newPhone
    };

    try {

        await fetch(`${apiUrl}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(updatedContact)
        });

        getContacts();

    } catch (error) {

        console.log("Update error");

    }

}


// search contact
document.getElementById("search").addEventListener("keyup", async function(){

    let searchValue = this.value.toLowerCase();

    let response = await fetch(apiUrl);

    let data = await response.json();

    contactList.innerHTML = "";

    let filteredData = data.filter((contact) => {

        return (
            contact.name.toLowerCase().includes(searchValue) ||
            contact.phone.includes(searchValue)
        );

    });

    filteredData.forEach((contact) => {

        let div = document.createElement("div");

        div.classList.add("contact");

        div.innerHTML = `
            <h3>${contact.name}</h3>
            <p>${contact.phone}</p>

            <button onclick="editContact(${contact.id}, '${contact.name}', '${contact.phone}')">
                Edit
            </button>

            <button onclick="deleteContact(${contact.id})">
                Delete
            </button>
        `;

        contactList.appendChild(div);

    });

});


getContacts();