
var firstNameInput = document.getElementById("fullNameInput");
var phoneNumberInput = document.getElementById("phoneInput");
var emailInputAddress = document.getElementById("emailInput");
var addressmailInput = document.getElementById("addressInput");
var groupSelect = document.getElementById("groupSelect");
var notesTextArea = document.getElementById("notesTextarea");
var favoriteCheckbox = document.getElementById("favoriteCheckbox");
var emergencyCheckbox = document.getElementById("emergencyCheckbox");
var searchInput = document.getElementById("searchInput");

var contactDialog = document.getElementById("scrollableBodyDialog");
var contactForm = document.getElementById("contactForm");
var dialogTitle = document.getElementById("scrollableBodyDialogLabel");

var contactList = [];
var editIndex = -1;

if (localStorage.getItem("contacts")) {
    contactList = JSON.parse(localStorage.getItem("contacts"));

    displayContacts();
    displayFavorites();
    displayEmergency();
    favCount();
    EmergencyCount();
}

function addContact() {
    if (!validateForm()) return;

    var fname = firstNameInput.value;
    var phoneInput = phoneNumberInput.value;
    var emailaddress = emailInputAddress.value;
    var addressInput = addressmailInput.value;
    var groupInput = groupSelect.value;
    var notesTextarea = notesTextArea.value;
    var isFavorite = favoriteCheckbox.checked;
    var isEmergency = emergencyCheckbox.checked;

    var contact = {
        name: fname,
        phone: phoneInput,
        email: emailaddress,
        address: addressInput,
        group: groupInput,
        notes: notesTextarea,
        favorite: isFavorite,
        emergency: isEmergency
    };

    if (editIndex === -1) {
        contactList.push(contact);
    } else {
        contactList[editIndex] = contact;
    }

    localStorage.setItem("contacts", JSON.stringify(contactList));

    displayContacts();
    displayFavorites();
    displayEmergency();
    favCount();
    EmergencyCount();

    resetContactForm();
    contactDialog.close();
}

function validateForm() {
    var nameRegex = /^[a-zA-Z\s]{2,}$/;
    var phoneRegex = /^\+?[0-9]{10,15}$/;
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    var isValid = true;

    var inputs = [
        firstNameInput,
        phoneNumberInput,
        emailInputAddress,
        addressmailInput,
        groupSelect
    ];

    var errors = [
        "nameError",
        "phoneError",
        "emailError",
        "addressError",
        "groupError"
    ];

    for (var i = 0; i < inputs.length; i++) {
        inputs[i].classList.remove("is-invalid");
        document.getElementById(errors[i]).innerHTML = "";
    }

    if (!nameRegex.test(firstNameInput.value.trim())) {
        document.getElementById("nameError").innerHTML =
            "Please enter a valid name.";
        firstNameInput.classList.add("is-invalid");
        isValid = false;
    }

    if (!phoneRegex.test(phoneNumberInput.value.trim())) {
        document.getElementById("phoneError").innerHTML =
            "Please enter a valid phone number.";
        phoneNumberInput.classList.add("is-invalid");
        isValid = false;
    }

    if (
        emailInputAddress.value.trim() !== "" &&
        !emailRegex.test(emailInputAddress.value.trim())
    ) {
        document.getElementById("emailError").innerHTML =
            "Please enter a valid email.";
        emailInputAddress.classList.add("is-invalid");
        isValid = false;
    }

    if (addressmailInput.value.trim() === "") {
        document.getElementById("addressError").innerHTML =
            "Address is required.";
        addressmailInput.classList.add("is-invalid");
        isValid = false;
    }

    if (groupSelect.value === "") {
        document.getElementById("groupError").innerHTML =
            "Please select a group.";
        groupSelect.classList.add("is-invalid");
        isValid = false;
    }

    return isValid;
}

function resetContactForm() {
    contactForm.reset();

    editIndex = -1;
    dialogTitle.innerHTML = "Add New Contact";

    var inputs = [
        firstNameInput,
        phoneNumberInput,
        emailInputAddress,
        addressmailInput,
        groupSelect
    ];

    var errors = [
        "nameError",
        "phoneError",
        "emailError",
        "addressError",
        "groupError"
    ];

    for (var i = 0; i < inputs.length; i++) {
        inputs[i].classList.remove("is-invalid");
        document.getElementById(errors[i]).innerHTML = "";
    }
}

function displayContacts() {
    var showContact = "";

    for (var i = 0; i < contactList.length; i++) {
        showContact += `
        <div class="col-12 lg:col-6">
            <div class="card contact-c card-translucent bg-white border-0 shadow-sm" style="border:1px solid #e0e0e0c5;">
                <div class="card-body">
                    <div class="contact-header d-flex flex-row align-items-center gap-3">
                        <span class="rounded-5 position-relative px-7 rounded-6 py-5 bg-success bg-gradient">
                            ${contactList[i].favorite ? `
                                <span class="position-absolute mt-3 ms-11 start-0 top-0 translate-middle-y badge rounded-circle py-2 px-2 border border-white theme-warning">
                                    <i class="fa-solid fa-star" style="font-size: 8px; color: white;"></i>
                                </span>
                            ` : ""}

                            ${contactList[i].emergency ? `
                                <span class="position-absolute mt-0 ms-11 start-0 top-100 translate-middle-y badge rounded-circle py-2 px-2 border border-white theme-danger">
                                    <i class="fa-solid fa-heart-pulse" style="font-size: 8px; color: white;"></i>
                                </span>
                            ` : ""}

                            <p class="mb-0 fg-white fw-bold fs-md">
                                ${contactList[i].name.charAt(0).toUpperCase()}
                            </p>
                        </span>

                        <div class="d-flex flex-column gap-1">
                            <h5 class="card-title mb-0 mt-0 fs-sm fw-semibold fg-black">${contactList[i].name}</h5>
                            <p class="card-text mb-0 mt-0 fs-sm fg-4">
                                <span class="bg-primary bg-10 rounded-4 py-1 px-2">
                                    <i class="fa-solid fs-xs fg-primary fa-phone"></i>
                                </span>
                                ${contactList[i].phone}
                            </p>
                        </div>
                    </div>

                    <p class="card-text mb-0 mt-0 fs-sm fg-4">
                        <span class="me-3 bg-accent bg-10 rounded-4 py-1 px-2">
                            <i style="color: blueviolet;" class="fa-solid fs-xs fa-envelope"></i>
                        </span>
                        ${contactList[i].email}
                    </p>

                    <p class="card-text mb-0 mt-0 fs-sm fg-4">
                        <span class="me-3 bg-success bg-10 rounded-4 py-1 px-3">
                            <i class="fa-solid fg-success fs-xs fa-location-dot"></i>
                        </span>
                        ${contactList[i].address}
                    </p>

                    <div class="d-flex flex-row gap-2 mt-3">
                        <span class="d-inline-block align-self-start rounded-4 px-2 py-1 bg-primary bg-20 fg-primary fs-xs text-white">
                            ${contactList[i].group}
                        </span>

                        ${contactList[i].emergency ? `
                            <span class="d-inline-block align-self-start rounded-4 px-2 py-1 bg-danger bg-20 fs-xs fg-danger">
                                <i class="fa-solid fa-heart-pulse me-2"></i>
                                Emergency
                            </span>
                        ` : ""}
                    </div>
                </div>

                <div class="card-footer py-4 fg-2" style="background-color: rgba(246, 245, 245, 0.793); border-top: 1px solid #e0e0e0c5;">
                    <div class="d-flex flex-row gap-1 justify-content-between align-items-center">
                        <div>
                            <button type="button" class="btn bg-success bg-10 rounded-6 border-0 py-2 px-4">
                                <i class="fa-solid fg-success fs-xs fa-phone"></i>
                            </button>

                            <button type="button" class="btn btn-accent bg-accent bg-10 rounded-6 border-0 py-2 px-4">
                                <i style="color: blueviolet;" class="fa-solid fs-xs fa-envelope"></i>
                            </button>
                        </div>

                        <div>
                            <button onclick="isFavorite(${i})" class="bg-transparent border-0 contact-icn rounded-3 px-3 py-3">
                                <i class="${contactList[i].favorite ? "fa-solid" : "fa-regular"} star-icn fg-3 fs-sm fa-star" style="${contactList[i].favorite ? "color: #ff9700;" : ""}"></i>
                            </button>

                            <button onclick="isEmergency(${i})" class="border-0 bg-transparent contact-icn rounded-3 px-3 py-3">
                                ${contactList[i].emergency
                                    ? `<i class="fa-solid fa-heart-pulse" style="color: rgb(255, 59, 59);"></i>`
                                    : `<i class="heart-icn fa-regular fg-3 fs-sm fa-heart"></i>`
                                }
                            </button>

                            <button type="button" onclick="editContact(${i})" data-bs-toggle="dialog" data-bs-target="#scrollableBodyDialog" class="border-0 bg-transparent contact-icn rounded-3 px-3 py-3">
                                <i class="fa-solid fg-4 fa-pen"></i>
                            </button>

                            <button type="button" onclick="deleteContact(${i})" class="border-0 bg-transparent contact-icn rounded-3 px-3 py-3">
                                <i class="trash-icn fa-solid fg-4 fs-sm fa-trash"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>`;
    }

    document.getElementById("contactsContainer").innerHTML = showContact;
}

function deleteContact(index) {
    var contactName = contactList[index].name;

    Swal.fire({
        title: "Delete Contact?",
        text: `Are you sure you want to delete ${contactName}? This action cannot be undone.`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        cancelButtonColor: "#6c757d",
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "Cancel"
    }).then((result) => {
        if (result.isConfirmed) {
            contactList.splice(index, 1);

            localStorage.setItem("contacts", JSON.stringify(contactList));

            displayContacts();
            displayFavorites();
            displayEmergency();
            favCount();
            EmergencyCount();

            Swal.fire({
                title: "Deleted!",
                text: `${contactName} has been deleted.`,
                icon: "success"
            });
        }
    });
}

function searchContacts() {
    var searchValue = searchInput.value.toLowerCase().trim();

    var filteredContacts = contactList.filter(function (contact) {
        return (
            contact.name.toLowerCase().includes(searchValue) ||
            contact.phone.toLowerCase().includes(searchValue) ||
            contact.email.toLowerCase().includes(searchValue) ||
            contact.address.toLowerCase().includes(searchValue) ||
            contact.group.toLowerCase().includes(searchValue)
        );
    });

    displaySearchResults(filteredContacts);
}

function displaySearchResults(filteredContacts) {
    var showContact = "";

    for (var i = 0; i < filteredContacts.length; i++) {
        var contact = filteredContacts[i];
        var originalIndex = contactList.indexOf(contact);

        showContact += `
        <div class="col-12 lg:col-6">
            <div class="card contact-c card-translucent bg-white border-0 shadow-sm" style="border:1px solid #e0e0e0c5;">
                <div class="card-body">
                    <div class="contact-header d-flex flex-row align-items-center gap-3">
                        <span class="rounded-5 position-relative px-7 rounded-6 py-5 bg-success bg-gradient">
                            ${contact.favorite ? `
                                <span class="position-absolute mt-3 ms-11 start-0 top-0 translate-middle-y badge rounded-circle py-2 px-2 border border-white theme-warning">
                                    <i class="fa-solid fa-star" style="font-size: 8px; color: white;"></i>
                                </span>
                            ` : ""}

                            ${contact.emergency ? `
                                <span class="position-absolute mt-0 ms-11 start-0 top-100 translate-middle-y badge rounded-circle py-2 px-2 border border-white theme-danger">
                                    <i class="fa-solid fa-heart-pulse" style="font-size: 8px; color: white;"></i>
                                </span>
                            ` : ""}

                            <p class="mb-0 fg-white fw-bold fs-md">
                                ${contact.name.charAt(0).toUpperCase()}
                            </p>
                        </span>

                        <div class="d-flex flex-column gap-1">
                            <h5 class="card-title mb-0 mt-0 fs-sm fw-semibold fg-black">${contact.name}</h5>
                            <p class="card-text mb-0 mt-0 fs-sm fg-4">
                                <span class="bg-primary bg-10 rounded-4 py-1 px-2">
                                    <i class="fa-solid fs-xs fg-primary fa-phone"></i>
                                </span>
                                ${contact.phone}
                            </p>
                        </div>
                    </div>

                    <p class="card-text mb-0 mt-0 fs-sm fg-4">
                        <span class="me-3 bg-accent bg-10 rounded-4 py-1 px-2">
                            <i style="color: blueviolet;" class="fa-solid fs-xs fa-envelope"></i>
                        </span>
                        ${contact.email}
                    </p>

                    <p class="card-text mb-0 mt-0 fs-sm fg-4">
                        <span class="me-3 bg-success bg-10 rounded-4 py-1 px-3">
                            <i class="fa-solid fg-success fs-xs fa-location-dot"></i>
                        </span>
                        ${contact.address}
                    </p>

                    <div class="d-flex flex-row gap-2 mt-3">
                        <span class="d-inline-block align-self-start rounded-4 px-2 py-1 bg-primary bg-20 fg-primary fs-xs text-white">
                            ${contact.group}
                        </span>

                        ${contact.emergency ? `
                            <span class="d-inline-block align-self-start rounded-4 px-2 py-1 bg-danger bg-20 fs-xs fg-danger">
                                <i class="fa-solid fa-heart-pulse me-2"></i>
                                Emergency
                            </span>
                        ` : ""}
                    </div>
                </div>

                <div class="card-footer py-4 fg-2" style="background-color: rgba(246, 245, 245, 0.793); border-top: 1px solid #e0e0e0c5;">
                    <div class="d-flex flex-row gap-1 justify-content-between align-items-center">
                        <div>
                            <button type="button" class="btn bg-success bg-10 rounded-6 border-0 py-2 px-4">
                                <i class="fa-solid fg-success fs-xs fa-phone"></i>
                            </button>

                            <button type="button" class="btn btn-accent bg-accent bg-10 rounded-6 border-0 py-2 px-4">
                                <i style="color: blueviolet;" class="fa-solid fs-xs fa-envelope"></i>
                            </button>
                        </div>

                        <div>
                            <button onclick="isFavorite(${originalIndex})" class="bg-transparent border-0 contact-icn rounded-3 px-3 py-3">
                                <i class="${contact.favorite ? "fa-solid" : "fa-regular"} star-icn fg-3 fs-sm fa-star" style="${contact.favorite ? "color: #ff9700;" : ""}"></i>
                            </button>

                            <button onclick="isEmergency(${originalIndex})" class="border-0 bg-transparent contact-icn rounded-3 px-3 py-3">
                                ${contact.emergency
                                    ? `<i class="fa-solid fa-heart-pulse" style="color: rgb(255, 59, 59);"></i>`
                                    : `<i class="heart-icn fa-regular fg-3 fs-sm fa-heart"></i>`
                                }
                            </button>

                            <button type="button" onclick="editContact(${originalIndex})" data-bs-toggle="dialog" data-bs-target="#scrollableBodyDialog" class="border-0 bg-transparent contact-icn rounded-3 px-3 py-3">
                                <i class="fa-solid fg-4 fa-pen"></i>
                            </button>

                            <button type="button" onclick="deleteContact(${originalIndex})" class="border-0 bg-transparent contact-icn rounded-3 px-3 py-3">
                                <i class="trash-icn fa-solid fg-4 fs-sm fa-trash"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>`;
    }

    document.getElementById("contactsContainer").innerHTML = showContact;
}

function editContact(i) {
    editIndex = i;

    var contact = contactList[i];

    firstNameInput.value = contact.name;
    phoneNumberInput.value = contact.phone;
    emailInputAddress.value = contact.email;
    addressmailInput.value = contact.address;
    groupSelect.value = contact.group;
    notesTextArea.value = contact.notes;
    favoriteCheckbox.checked = contact.favorite;
    emergencyCheckbox.checked = contact.emergency;

    dialogTitle.innerHTML = "Edit Contact";
}

function favCount() {
    var favCounter = 0;

    for (var i = 0; i < contactList.length; i++) {
        if (contactList[i].favorite) {
            favCounter++;
        }
    }

    document.getElementById("favourite-count").innerHTML = `
        <h5 class="mb-0 mt-0 fs-xs fw-medium fg-3 text-uppercase">Favorites</h5>
        <p id="favoritesCount" class="stats-no mb-0 mt-0 fg-black fw-bold" style="font-size: 24px;">${favCounter}</p>
    `;
}

function EmergencyCount() {
    var emergencyCounter = 0;

    for (var i = 0; i < contactList.length; i++) {
        if (contactList[i].emergency) {
            emergencyCounter++;
        }
    }

    document.getElementById("emergency-c").innerHTML = `
        <h5 class="mb-0 mt-0 fs-xs fw-medium fg-3 text-uppercase">Emergency</h5>
        <p id="emergencyCount" class="stats-no mb-0 mt-0 fg-black fw-bold" style="font-size: 24px;">${emergencyCounter}</p>
    `;
}

function isFavorite(contact) {
    contactList[contact].favorite = !contactList[contact].favorite;

    localStorage.setItem("contacts", JSON.stringify(contactList));

    displayContacts();
    displayFavorites();
    favCount();
}

function displayFavorites() {
    var favContact = "";

    for (var i = 0; i < contactList.length; i++) {
        if (contactList[i].favorite) {
            favContact += `
            <div class="col-12 w-100">
                <span class="rounded-6 d-block py-4 px-3 fw-medium fs-sm fg-4" style="background-color: rgba(200, 200, 200, 0.066);">
                    <div class="d-flex flex-row justify-content-between align-items-center">
                        <div class="d-flex flex-row gap-2 align-items-center">
                            <span class="rounded-5 me-1 px-5 rounded-6 py-3 bg-success bg-gradient">
                                <p class="mb-0 fg-white fw-bold fs-md">
                                    ${contactList[i].name.charAt(0).toUpperCase()}
                                </p>
                            </span>

                            <div class="d-flex flex-column gap-1 lh-1">
                                <h5 class="mb-0 mt-0 fs-sm fw-medium fg-black">${contactList[i].name}</h5>
                                <p class="card-text mb-0 mt-0 fs-sm fg-4">${contactList[i].phone}</p>
                            </div>
                        </div>

                        <button class="border-0 bg-success bg-10 rounded-4 py-2 px-4">
                            <i class="fa-solid fs-xs fg-success fa-phone"></i>
                        </button>
                    </div>
                </span>
            </div>`;
        }
    }

    document.getElementById("favoritesList").innerHTML = favContact;
}

function isEmergency(contact) {
    contactList[contact].emergency = !contactList[contact].emergency;

    localStorage.setItem("contacts", JSON.stringify(contactList));

    displayContacts();
    displayEmergency();
    EmergencyCount();
}

function displayEmergency() {
    var EmergencyContact = "";

    for (var i = 0; i < contactList.length; i++) {
        if (contactList[i].emergency) {
            EmergencyContact += `
            <div class="col-12 w-100">
                <span class="rounded-6 d-block py-4 px-3 fw-medium fs-sm fg-4" style="background-color: rgba(200, 200, 200, 0.066);">
                    <div class="d-flex flex-row justify-content-between align-items-center">
                        <div class="d-flex flex-row gap-2 align-items-center">
                            <span class="rounded-5 me-1 px-5 rounded-6 py-3 bg-success bg-gradient">
                                <p class="mb-0 fg-white fw-bold fs-md">
                                    ${contactList[i].name.charAt(0).toUpperCase()}
                                </p>
                            </span>

                            <div class="d-flex flex-column gap-1 lh-1">
                                <h5 class="mb-0 mt-0 fs-sm fw-medium fg-black">${contactList[i].name}</h5>
                                <p class="card-text mb-0 mt-0 fs-sm fg-4">${contactList[i].phone}</p>
                            </div>
                        </div>

                        <button class="border-0 bg-danger bg-10 rounded-4 py-2 px-4">
                            <i class="fa-solid fs-xs fg-danger fa-phone"></i>
                        </button>
                    </div>
                </span>
            </div>`;
        }
    }

    document.getElementById("emergencyList").innerHTML = EmergencyContact;
}

searchInput.addEventListener("input", searchContacts);

document.getElementById("addContactBtnDesktop").addEventListener("click", resetContactForm);
document.getElementById("addContactBtnMobile").addEventListener("click", resetContactForm);
