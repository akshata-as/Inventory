// Function to fetch and display available equipment
function fetchAvailableEquipment() {
    fetch('/api/availableEquipment') // Adjust the endpoint as necessary
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(data => {
            const tableBody = document.querySelector('#equipmentTable tbody');
            tableBody.innerHTML = ''; // Clear existing rows

            data.forEach((item, index) => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${index + 1}</td>
                    <td>${item.Sport}</td>
                    <td>${item.Particulars}</td>
                    <td>${item.Total}</td>
                    <td>${item.In_Usage}</td>
                    <td>${item.Damage}</td>
                    <td>${item.Total_Availability}</td>
                    <td>${item.remarks || '-'}</td>
                `;
                tableBody.appendChild(row);
            });
        })
        .catch(error => {
            console.error('Error fetching available equipment:', error);
        });
}

// Call the function to fetch available equipment when the page loads
document.addEventListener('DOMContentLoaded', fetchAvailableEquipment);
