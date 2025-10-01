const alumniList = document.getElementById('alumniList');
const nameSearch = document.getElementById('nameSearch');
const yearFilter = document.getElementById('yearFilter');
const companySearch = document.getElementById('companySearch');
const API_URL = 'http://localhost:8080/alumini';

let alumniData = [];

// Fetch all alumni on page load
async function fetchAlumni() {
  try {
    const res = await fetch(API_URL);
    alumniData = await res.json();
    alumniList.innerHTML = `<p class="info-text">Use the search filters to find alumni.</p>`;
  } catch (err) {
    console.error(err);
  }
}

// Render alumni cards
function renderAlumni(data) {
  alumniList.innerHTML = '';
  if (data.length === 0) {
    alumniList.innerHTML = `<p class="info-text">No alumni found matching your search.</p>`;
    return;
  }

  data.forEach(a => {
    const card = document.createElement('div');
    card.classList.add('alumni-card');
    card.innerHTML = `
      <p><strong>${a.name}</strong></p>
      <p>Year: ${a.year}</p>
      <p>Company: ${a.company}</p>
      <p>Role: ${a.role}</p>
      <p>Location: ${a.location}</p>
      <button class="invite-btn">Invite</button>
    `;
    alumniList.appendChild(card);

    // Invite button functionality (open Gmail)
    const inviteBtn = card.querySelector('.invite-btn');
    inviteBtn.addEventListener('click', () => {
      const subject = encodeURIComponent("Invitation");
      const body = encodeURIComponent(`Hi ${a.name}, you are invited!`);
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${a.email}&su=${subject}&body=${body}`;
      window.open(gmailUrl, "_blank");
    });
  });
}

function filterAlumni() {
  const nameVal = nameSearch.value.toLowerCase().trim();
  const yearVal = yearFilter.value;
  const companyVal = companySearch.value.toLowerCase().trim();

  // If all filters are empty, show placeholder and exit
  if (!nameVal && !yearVal && !companyVal) {
    alumniList.innerHTML = `<p class="info-text">Use the search filters to find alumni.</p>`;
    return;
  }

  const filtered = alumniData.filter(a => {
    const matchesName = !nameVal || (a.name && a.name.toLowerCase().includes(nameVal));
    const matchesYear = !yearVal || a.year === yearVal;
    const matchesCompany = !companyVal || (a.company && a.company.toLowerCase().includes(companyVal));
    return matchesName && matchesYear && matchesCompany;
  });

  renderAlumni(filtered);
}


// Event listeners for filters
nameSearch.addEventListener('input', filterAlumni);
yearFilter.addEventListener('change', filterAlumni);
companySearch.addEventListener('input', filterAlumni);

fetchAlumni();
