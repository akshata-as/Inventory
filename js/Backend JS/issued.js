async function fetchIssuedEquipment() {
    try {
        const response = await fetch('/api/issued'); // Fetch data from the API
        const issues = await response.json();
        const tableBody = document.querySelector('#issued tbody');
        tableBody.innerHTML = ''; // Clear existing rows

        if (issues.length === 0) {
            const row = document.createElement('tr');
            row.innerHTML = `<td colspan="10">No issued equipment found.</td>`; // Updated colspan to match the number of columns
            tableBody.appendChild(row);
            return;
        }

        issues.forEach((item, index) => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${index + 1}</td>
                <td>${item.Student_Name}</td> <!-- Updated to match backend field -->
                <td>${item.Roll_no}</td>
                <td>${item.Mobile_no}</td> <!-- Updated to match backend field -->
                <td>${item.academic_year}</td>
                <td>${item.institute}</td>
                <td>${item.sport}<br>${item.reason || 'N/A'}</td>
                <td>${item.equipment}</td>
                <td>${new Date(item.issued_date).toLocaleDateString()} ${item.issued_time}</td> <!-- Updated to match backend field -->
            `;
            tableBody.appendChild(row);
        });
    } catch (error) {
        console.error('Error fetching issued equipment:', error);
    }
}

// Fetch data when the page loads
window.onload = fetchIssuedEquipment;

function filterByInstitute() {
    const selected = document.getElementById("instituteSelect").value;
    if (selected) {
      window.location.href = `issued.html?institute=${encodeURIComponent(selected)}`;
    } else {
      window.location.href = "issued.html";
    }
  }

  async function fetchIssuedData() {
    const institute = document.getElementById("instituteFilter").value;
    let url = '/api/issued';
    if (institute) {
      url += `?institute=${encodeURIComponent(institute)}`;
    }

    const res = await fetch(url);
    const data = await res.json();
    const tbody = document.querySelector('#issued tbody');
    tbody.innerHTML = '';

    data.forEach((row, index) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${index + 1}</td>
        <td>${row.Student_Name}</td>
        <td>${row.Roll_no}</td>
        <td>${row.Mobile_no}</td>
        <td>${row.academic_year}</td>
        <td>${row.institute}</td>
        <td>${row.sport}<br>(${row.reason || 'N/A'})</td>
        <td>${row.equipment}</td>
        <td>${row.issued_date} ${row.issued_time}</td>
      `;
      tbody.appendChild(tr);
    });
  }

  // Load data on page load
  window.onload = fetchIssuedData;
  