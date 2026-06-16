document.addEventListener('DOMContentLoaded', function() {
    const totalEquipmentElement = document.getElementById('totalEquipment');
    const availableEquipmentElement = document.getElementById('availableEquipment');
    const maheBangaloreElement = document.getElementById('maheBangalore');
    const mitBangaloreElement = document.getElementById('mitBangalore');
    const smiBangaloreElement = document.getElementById('smiBangalore');
    const damagedEquipmentElement = document.getElementById('damagedEquipment');

    function updateEquipmentCounts() {
        fetch('http://localhost:3000/api/equipment-counts')
            .then(response => {
                if (!response.ok) {
                    throw new Error('Failed to fetch equipment counts');
                }
                return response.json();
            })
            .then(data => {
                totalEquipmentElement.innerText = data.total_equipment;
                availableEquipmentElement.innerText = data.available_equipment;
                maheBangaloreElement.innerText = data.mahe_bangalore;
                mitBangaloreElement.innerText = data.mit_bangalore;
                smiBangaloreElement.innerText = data.smi_bangalore;
                damagedEquipmentElement.innerText = data.damaged_equipment;
            })
            .catch(error => {
                console.error('Error:', error);
            });
    }

    updateEquipmentCounts();
});

    // Function to fetch equipment counts
    // async function fetchEquipmentCounts() {
    //     try {
    //         const response = await fetch('/api/equipment-counts');
    //         const counts = await response.json();
    //         document.getElementById('returnedEquipment').textContent = counts.returned_count;
    //         document.getElementById('damagedEquipment').textContent = counts.damaged_count;
    //     } catch (error) {
    //         console.error('Error fetching equipment counts:', error);
    //     }
    // }

    // // Fetch counts when the page loads
    // window.onload = fetchEquipmentCounts;