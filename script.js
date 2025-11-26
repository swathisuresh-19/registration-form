// --- CONFIGURATION: Define your API endpoint ---
const API_BASE_URL = "http://localhost:3000/users";

// --- REGISTRATION FORM ELEMENTS (index.html) ---
const registerForm = document.querySelector("form");
const nameInput = document.querySelector('input[name="full_name"]');
const emailInput = document.querySelector('input[name="email"]');
const phoneInput = document.querySelector('input[name="phone"]');
const addressInput = document.querySelector('input[name="address"]');
// Note: 'role' elements and specific error divs were removed as they were not in your HTML.

// --- USER MANAGEMENT ELEMENTS (user.html) ---
const usersBody = document.querySelector("#userTable tbody");
const modal = document.getElementById("editModal"); // Corresponds to user.html's #editModal
const modalContent = document.querySelector(".modal-content");
const closeModalBtn = document.querySelector(".close-btn");

// Function to clear form inputs after successful registration
function clearForm() {
    if (nameInput) nameInput.value = "";
    if (emailInput) emailInput.value = "";
    if (phoneInput) phoneInput.value = "";
    if (addressInput) addressInput.value = "";
}

// Function to clear validation errors (simple clear function remains, though actual error elements are not defined)
function clearErrors() {
    // Assuming error messages are hidden/cleared elsewhere or handled by browser
}

// --- 1. REGISTRATION LOGIC (index.html) ---
if (registerForm) {
    registerForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        let isValid = true;
        clearErrors();

        // Simplified Validation Logic (based on required fields)
        if (nameInput && nameInput.value.trim() === "") { isValid = false; }
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailInput && (!emailInput.value.trim() || !emailPattern.test(emailInput.value))) { isValid = false; }
        const phonePattern = /^[0-9]{10}$/;
        if (phoneInput && (!phoneInput.value.trim() || !phonePattern.test(phoneInput.value))) { isValid = false; }
        if (addressInput && (addressInput.value.trim() === "" || addressInput.value.trim().length < 5)) { isValid = false; }
        // The original code included 'role' validation, which is removed here as it's missing in your HTML.

        if (!isValid) {
            alert("Please fill out the form correctly (e.g., 10-digit phone, valid email, 5+ character address).");
            return;
        }

        try {
            const response = await fetch(API_BASE_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    fullName: nameInput.value,
                    email: emailInput.value,
                    phoneNumber: phoneInput.value,
                    address: addressInput.value,
                    // Note: 'role' is omitted
                }),
            });
            
            if (response.ok) {
                alert("Registration successful!");
                clearForm();
            } else {
                const error = await response.json();
                alert("Error: " + (error.message || response.statusText));
            }
        } catch (err) {
            console.error(err);
            alert("Failed to connect to server. Ensure the backend is running on port 3000.");
        }
    });
}

// --- 2. USER MANAGEMENT LOGIC (user.html) ---

async function fetchUsers() {
    if (!usersBody) return;
    try {
        const response = await fetch(API_BASE_URL);
        if (!response.ok) throw new Error("Failed to fetch users");
        const users = await response.json();
        usersBody.innerHTML = "";

        if (users.length === 0) {
             // FIX 1: Corrected template literal syntax
             usersBody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: #999; padding: 10px;">No registered users found.</td></tr>`;
             return;
        }
        
        users.forEach((user, index) => {
            const row = document.createElement("tr");
            // Removed Tailwind classes and used simple styling for table rows
            row.innerHTML = `
                <td>${user.id ? user.id.substring(0, 4) + '...' : index + 1}</td>
                <td>${user.fullName || 'N/A'}</td>
                <td>${user.email || 'N/A'}</td>
                <td>${user.phoneNumber || 'N/A'}</td>
                <td>${user.address || 'N/A'}</td>
                <td>${user.note || "N/A"}</td>
                <td>
                    <button class="edit-btn">Edit</button>
                    <button class="delete-btn">Delete</button>
                </td>
            `;
            row.querySelector(".edit-btn").addEventListener("click", () => openUpdateModal(user));
            row.querySelector(".delete-btn").addEventListener("click", () => deleteUser(user.id));
            usersBody.appendChild(row);
        });
    } catch (error) {
        console.error("Error fetching users:", error);
        // FIX 2: Corrected template literal syntax
        usersBody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: red; padding: 10px;">Failed to load users. Is the backend server running on ${API_BASE_URL}?</td></tr>`;
    }
}

async function deleteUser(id) {
    if (!id || !confirm("Are you sure you want to delete this user? This action cannot be undone.")) return;
    try {
        // FIX 3: Corrected template literal syntax
        const response = await fetch(`${API_BASE_URL}/${id}`, {
            method: "DELETE",
        });
        if (response.ok) {
            alert("User deleted successfully!");
            fetchUsers();
        } else {
            const error = await response.json();
            alert("Failed to delete user: " + (error.message || response.statusText));
        }
    } catch (error) {
        console.error("Error deleting user:", error);
        alert("Failed to connect to the server.");
    }
}

function openUpdateModal(user) {
    if (!modalContent || !modal) return;

    // Use the inner structure of your user.html modal
    modal.style.display = "flex"; // Show the modal

    // Populate input fields in the modal
    document.getElementById("e_id").value = user.id || '';
    document.getElementById("e_full_name").value = user.fullName || '';
    document.getElementById("e_email").value = user.email || '';
    document.getElementById("e_phone").value = user.phoneNumber || '';
    document.getElementById("e_address").value = user.address || '';
    document.getElementById("e_note").value = user.note || ''; // Assumed 'note' maps to 'Note' in HTML

    // Re-attach listener to Save Changes button
    document.getElementById("saveEdit").onclick = (e) => {
        e.preventDefault();
        updateUser(user.id);
    };
}

function closeEdit() {
    if (modal) modal.style.display = "none";
}

async function updateUser(id) {
    const userData = {
        fullName: document.getElementById("e_full_name").value,
        email: document.getElementById("e_email").value,
        phoneNumber: document.getElementById("e_phone").value,
        address: document.getElementById("e_address").value,
        note: document.getElementById("e_note").value,
        // role is omitted
    };

    if (!userData.fullName || !userData.email || !userData.address) {
        return alert("Name, Email, and Address are required fields.");
    }

    try {
        const response = await fetch(`${API_BASE_URL}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(userData),
        });

        if (response.ok) {
            alert("User updated successfully!");
            closeEdit();
            fetchUsers();
        } else {
            const error = await response.json();
            alert(`Update failed: ${error.message || response.statusText}`);
        }
    } catch (error) {
        console.error("Error updating user:", error);
        alert("Failed to connect to the server.");
    }
}

// Attach listener to 'Cancel' button in the modal
if (closeModalBtn) {
    closeModalBtn.addEventListener("click", closeEdit);
}

// Close modal when clicking outside
if (modal) {
    window.addEventListener("click", (e) => {
        if (e.target === modal) closeEdit();
    });
}

// Load users when the user list page is fully loaded
if (usersBody) {
    window.addEventListener("DOMContentLoaded", fetchUsers);
}