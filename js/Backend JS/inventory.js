 // Function to get query parameters
 function getQueryParam(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
  }

  // Auto-select institute from URL on page load
  window.onload = function() {
    const selectedInstitute = getQueryParam("institute");
    if (selectedInstitute) {
      const dropdown = document.getElementById("issue-form-institute");
      dropdown.value = selectedInstitute;
      showTable(); // trigger table display
    }
  };

// Function to add click event to table rows
function addRowClickListeners() {
    const tables = document.querySelectorAll('.institute-table tbody');
    tables.forEach(table => {
        table.addEventListener('click', function(event) {
            const row = event.target.closest('tr'); // Get the clicked row
            if (row) {
                // Remove 'selected' class from all rows
                const allRows = table.querySelectorAll('tr');
                allRows.forEach(r => r.classList.remove('selected'));

                // Add 'selected' class to the clicked row
                row.classList.add('selected');
            }
        });
    });
}

// Function to get the selected row data
function getSelectedRow() {
    const selectedRow = document.querySelector('.institute-table tbody tr.selected');
    if (selectedRow) {
        const cells = selectedRow.querySelectorAll('td');
        return {
            id: cells[0].innerText, // Assuming the first cell is the ID (Sl_No)
            tableName: selectedRow.closest('.institute-table').id, // Get the table name from the ID
            sport: cells[1].innerText,
            particulars: cells[2].innerText, // Old equipment name
            total: cells[3].innerText,
            in_usage: cells[4].innerText,
            damage: cells[5].innerText,
            total_availability: cells[6].innerText,
            remarks: cells[7].innerText
        };
    }
    return null; // No row selected
}

// Call the function to add listeners when the page loads
addRowClickListeners();

document.getElementById('updateButton').addEventListener('click', function() {
    document.getElementById('equipmentEditForm').reset();
    document.getElementById('editForm').style.display = 'none';
    // Show the update form
    document.getElementById('updateForm').style.display = 'block';
});

// Cancel button functionality
document.getElementById('cancelUpdateButton').addEventListener('click', function() {
    document.getElementById('equipmentUpdateForm').reset(); // Reset the form
    // Hide the update form
    document.getElementById('updateForm').style.display = 'none';
});

document.getElementById('equipmentUpdateForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent the default form submission

    // Gather form data
    const formData = {
        tableName: document.getElementById('tableName').value,
        sportName: document.getElementById('sportName').value,
        equipmentName: document.getElementById('equipmentName').value,
        noOfItems: document.getElementById('noOfItems').value,
        inUsage: document.getElementById('inUsage').value,
        damaged: document.getElementById('damaged').value,
        totalAvailability: document.getElementById('totalAvailability').value,
        remarks: document.getElementById('remarks').value
    };

    // Send data to the server
    fetch('/api/updateEquipment', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return response.json();
    })
    .then(data => {
        console.log('Success:', data);
        alert("Equipment inserted successfully");
        document.getElementById('equipmentUpdateForm').reset(); // Reset the form
        // Hide the form after submission
        document.getElementById('updateForm').style.display = 'none';
        // Optionally, refresh the table or show a success message
    })
    .catch(error => {
        console.error('Error:', error);
    });
});

document.getElementById('editButton').addEventListener('click', function() {
    document.getElementById('equipmentEditForm').reset();
        // Hide the update form
    document.getElementById('editForm').style.display = 'none';
});

// Cancel button functionality
document.getElementById('cancelEditButton').addEventListener('click', function() {
    document.getElementById('equipmentUpdateForm').reset(); // Reset the form
    // Hide the update form
    document.getElementById('editForm').style.display = 'none';
});

// Show the edit form and populate it with the selected row's data  
document.getElementById('editButton').addEventListener('click', function() {
    document.getElementById('equipmentUpdateForm').reset();
    document.getElementById('updateForm').style.display = 'none';
    const selectedRow = getSelectedRow(); // Implement this function to get the selected row data
    if (selectedRow) {
        document.getElementById('editRowId').value = selectedRow.id; // Assuming you have an ID for the row
        document.getElementById('editTableName').value = selectedRow.tableName; // Set the table name
        document.getElementById('editSportName').value = selectedRow.sport; // Set the sport name
        document.getElementById('editEquipmentName').value = selectedRow.particulars; // Set the equipment name
        document.getElementById('editNoOfItems').value = selectedRow.total; // Set the total items
        document.getElementById('editInUsage').value = selectedRow.in_usage; // Set in usage
        document.getElementById('editDamaged').value = selectedRow.damage; // Set damaged
        document.getElementById('editTotalAvailability').value = selectedRow.total_availability; // Set total availability
        document.getElementById('editRemarks').value = selectedRow.remarks;

        // Show the edit form
        document.getElementById('editForm').style.display = 'block';
    } else {
        alert('Please select a row to update.');
    }
});

// Handle the edit form submission
document.getElementById('equipmentEditForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent the default form submission

    const selectedRow = getSelectedRow(); // Get the selected row data
    const formData = {
        tableName: document.getElementById('editTableName').value,
        sportName: document.getElementById('editSportName').value,
        equipmentName: document.getElementById('editEquipmentName').value,
        noOfItems: document.getElementById('editNoOfItems').value,
        inUsage: document.getElementById('editInUsage').value,
        damaged: document.getElementById('editDamaged').value,
        totalAvailability: document.getElementById('editTotalAvailability').value,
        remarks: document.getElementById('editRemarks').value,
        oldEquipmentName: selectedRow.particulars // Pass the old equipment name
    };

    // Send data to the server to update the row
    fetch('/api/editEquipment', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return response.json();
    })
    .then(data => {
        console.log('Success:', data);
        alert("Equipment updated successfully");
        document.getElementById('equipmentEditForm').reset(); // Reset the form
        // Hide the edit form after submission
        document.getElementById('editForm').style.display = 'none';
        // Optionally, refresh the table or show a success message
    })
    .catch(error => {
        console.error('Error:', error);
    });
});

// Mapping of institute names to table names
const instituteTableMap = {
    'MAHE_Bangalore': 'mahe_bangalore',
    'Manipal_Institute_of_Technology': 'manipal_institute_of_technology',
    'Department_of_Commerce': 'department_of_commerce',
    'Manipal_Law_School': 'manipal_law_school',
    'Department_of_Public_Policy': 'department_of_public_policy',
    'Department_of_Liberal_Arts_Humanities_and_Social_Sciences': 'department_of_liberal_arts',
    'T_A_Pai_Management_Institute': 'tapmi',
    'Manipal_Institute_of_Regenerative_Medicine': 'mirm',
    'Srishti_Manipal_Institute_of_Art_Design_and_Technology': 'srishti_manipal_institute',
    'Hostel_MAHE_BLR': 'hostel_mahe_blr'
};

// Handle the delete button click
document.getElementById('deleteButton').addEventListener('click', function() {
    const selectedRow = getSelectedRow(); // Get the selected row data
    if (selectedRow) {
        const confirmDelete = confirm('Are you sure you want to delete this row?');
        if (confirmDelete) {
            // Map the selected table name to the actual table name
            const actualTableName = instituteTableMap[selectedRow.tableName];

            // Send delete request to the server
            fetch('/api/deleteEquipment', {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ equipmentName: selectedRow.particulars, tableName: actualTableName }) // Send the actual table name and equipment name
            })
            .then(response => {
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                return response.json();
            })
            .then(data => {
                console.log('Success:', data);
                alert("Equipment deleted successfully");
                document.getElementById('equipmentUpdateForm').reset();
                document.getElementById('equipmentEditForm').reset();
                // Optionally, refresh the table or show a success message
            })
            .catch(error => {
                console.error('Error:', error);
            });
        }
    } else {
        alert('Please select a row to delete.');
    }
});

function showTable() {
    const instituteSelect = document.getElementById('issue-form-institute');
    const selectedInstitute = instituteSelect.value;

    console.log('Selected Institute:', selectedInstitute); // Debugging line

    // Hide all institute tables
    const instituteTables = document.querySelectorAll('.institute-table');
    instituteTables.forEach(table => {
        table.style.display = 'none';
    });

    // Show the selected institute table
    if (selectedInstitute) {
        fetch(`/api/institute/${encodeURIComponent(selectedInstitute)}`)
            .then(response => {
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                return response.json();
            })
            .then(data => {
                console.log('Data fetched from API:', data); // Log the data to see its structure
                // Populate the table with data
                const tableBody = document.querySelector(`#${selectedInstitute} tbody`);
                
                // Check if tableBody is found
                console.log('Selecting Table Body with ID:', `#${selectedInstitute} tbody`); // Debugging line
                console.log('Table Body:', tableBody); // Debugging line
                if (!tableBody) {
                    console.error(`Table body not found for institute: ${selectedInstitute}`);
                    return;
                }

                tableBody.innerHTML = ''; // Clear existing rows

                data.forEach((item, index) => {
                    const row = document.createElement('tr');
                    row.innerHTML = `
                        <td>${index + 1}</td>
                         <td>${item.Sport || '-'}</td>
                         <td>${item.Particulars || '-'}</td>
                         <td>${item.Total || 0}</td>
                         <td>${item.In_Usage || 0}</td>
                         <td>${item.Damage || 0}</td>
                         <td>${item.Total_Availability || 0}</td>
                         <td>${item.remarks || '-'}</td>
                    `;
                    tableBody.appendChild(row);
                });

                // Display the table for the selected institute
                const selectedTable = document.getElementById(selectedInstitute);
                if (selectedTable) {
                    selectedTable.style.display = 'block';
                } else {
                    console.error(`Table not found for institute: ${selectedInstitute}`);
                }
            })
            .catch(error => {
                console.error('Error fetching institute data:', error);
            });
    }
}
