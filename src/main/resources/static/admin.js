console.log("JS is loaded!");

const form = document.getElementById('alumniForm');
const showBtn = document.getElementById('showAlumniBtn');
const alumniList = document.getElementById('alumniList');
const API_URL = 'http://localhost:8080/alumini';
let isShowing = false;

// Add alumni
form?.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Build alumni object directly from form elements
    const alumniData = {
        name: form.name.value.trim(),
        year: form.year.value.trim(),
        company: form.company.value.trim(),
        role: form.role.value.trim(),
        location: form.location.value.trim(),
        email: form.email.value.trim()
    };

    console.log('Sending:', alumniData); // Debug

    try {
        const res = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(alumniData)
        });

        if (res.ok) {
            alert('Alumni added successfully!');
            form.reset();
            if (isShowing) showAlumni();
        } else {
            const text = await res.text();
            alert('Error adding alumni: ' + text);
        }
    } catch (err) {
        console.error(err);
        alert('Error adding alumni.');
    }
});

// Show/hide alumni list
showBtn?.addEventListener('click', () => {
    if (isShowing) {
        alumniList.innerHTML = '';
        showBtn.textContent = 'Show Alumni';
        isShowing = false;
    } else {
        showAlumni();
    }
});

// Fetch and show alumni
async function showAlumni() {
    alumniList.innerHTML = '';

    try {
        const res = await fetch(API_URL);
        const data = await res.json();

 data.forEach(a => {
    const card = document.createElement('div');
    card.classList.add('alumni-card');

    card.innerHTML = `
        <p><strong>Name:</strong> ${a.name}</p>
        <p><strong>Year:</strong> ${a.year}</p>
        <p><strong>Company:</strong> ${a.company}</p>
        <p><strong>Role:</strong> ${a.role}</p>
        <p><strong>Location:</strong> ${a.location}</p>
        <p><strong>Email:</strong> ${a.email || 'N/A'}</p>
        <button class="invite-btn" data-email="${a.email}">Invite</button>
        <button class="delete-btn" data-id="${a.id}">Delete</button>
    `;

    alumniList.appendChild(card);

   
   // Invite button functionality
const inviteBtn = card.querySelector('.invite-btn');
inviteBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // prevent other clicks like flipping or card actions

    const subject = encodeURIComponent("Invitation");
    const body = encodeURIComponent(`Hi ${a.name}`);

    // Open Gmail compose in a new tab
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${a.email}&su=${subject}&body=${body}`;
    window.open(gmailUrl, "_blank");
});


    // Delete button functionality (unchanged)
    const deleteBtn = card.querySelector('.delete-btn');
    deleteBtn.addEventListener('click', async (e) => {
        e.stopPropagation();
        const id = deleteBtn.dataset.id;
        const confirmDelete = confirm("Are you sure you want to delete this alumni?");
        if (!confirmDelete) return;

        try {
            const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
            if (res.ok) {
                alert("Alumni deleted successfully!");
                card.remove();
            } else {
                const text = await res.text();
                alert("Error deleting alumni: " + text);
            }
        } catch (err) {
            console.error(err);
            alert("Error deleting alumni.");
        }
    });
});




        showBtn.textContent = 'Hide Alumni';
        isShowing = true;
    } catch (err) {
        console.error(err);
    }
    
}
