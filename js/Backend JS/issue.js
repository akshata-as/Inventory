// Retrieving data and storing it in the database 
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('issuedEquipmentForm').addEventListener('submit', function(event) {
        event.preventDefault(); // Prevent the default form submission

        const username = localStorage.getItem('username'); // Fetch the username from local storage

        // Check if username is null or empty
        if (!username) {
            alert('Username is not found in local storage. Please log in again.');
            return; // Prevent form submission
        }

        const formData = {
            studentName: document.getElementById('studentName').value, // Updated field
            rollNo: document.getElementById('studentRollNo').value, // Updated field
            mobileNumber: document.getElementById('mobileNumber').value, // Updated field
            academicYear: document.getElementById('academicYear').value, // Updated field
            institute: document.getElementById('issue-form-institute').value, // Updated field
            issuedDate: document.getElementById('issuedDate').value, // Updated field
            sport: document.getElementById('sportSelect').value, // Updated field
            equipment: Array.from(document.querySelectorAll('input[name="equipment"]:checked')).map(checkbox => checkbox.value), // Updated field
            quantity: document.getElementById('quantityOfEquipment').value, // Updated field
            condition: document.getElementById('conditionOfEquipment').value, // Updated field
            reason: document.getElementById('reason').value, 
            issuedFrom: username // Add the issued_from field
        };

        // Get the value of the input fields
        const rollNo = document.getElementById('studentRollNo').value;
        const mobileNumber = document.getElementById('mobileNumber').value;

        // Regular expression to match exactly 9 alphanumeric characters for roll number
        const rollNoRegex = /^[a-zA-Z0-9]{9}$/;

        // Regular expression to match exactly 10 digits for mobile number
        const mobileNumberRegex = /^\d{10}$/;

        // Validate Roll No
        if (!rollNoRegex.test(rollNo)) {
            alert('The Student Roll No. must contain exactly 9 digits or alphabetic characters.');
            return; // Prevent form submission
        }

        // Validate Mobile Number
        if (!mobileNumberRegex.test(mobileNumber)) {
            alert('The Mobile Number must contain exactly 10 digits.');
            return; // Prevent form submission
        }

        // If both validations pass, proceed to submit the form
        fetch('/api/issue', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        })
        .then(response => {
            if (response.ok) {
                return response.json();
            } else {
                throw new Error('Failed to submit data');
            }
        })
        .then(data => {
            console.log('Data submitted successfully!', data);
            alert("Equipment issued successfully");
            document.getElementById('issuedEquipmentForm').reset(); // Reset the form
        })
        .catch(error => {
            console.error('Error:', error);
        });
    });
});
