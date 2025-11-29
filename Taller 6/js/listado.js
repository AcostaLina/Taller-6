var pets = [];
var owners = [];

var listingTableBody = document.querySelector('#listingTable tbody');
var noListingMessage = document.getElementById('noListingMessage');

window.addEventListener('DOMContentLoaded', function() {
    loadData();
    renderListing();
});

function loadData() {
    var storedPets = localStorage.getItem('pets');
    var storedOwners = localStorage.getItem('owners');
    
    if (storedPets) {
        pets = JSON.parse(storedPets);
    }
    
    if (storedOwners) {
        owners = JSON.parse(storedOwners);
    }
}

function formatDate(dateString) {
    var date = new Date(dateString + 'T00:00:00');
    var day = String(date.getDate()).padStart(2, '0');
    var month = String(date.getMonth() + 1).padStart(2, '0');
    var year = date.getFullYear();
    return day + '/' + month + '/' + year;
}

function getOwnerName(ownerId) {
    var owner = owners.find(function(o) {
        return o.id === ownerId;
    });
    return owner ? owner.nombre : 'Dueño no encontrado';
}

function renderListing() {
    listingTableBody.innerHTML = '';
    
    if (pets.length === 0) {
        noListingMessage.style.display = 'block';
        noListingMessage.textContent = 'No hay mascotas registradas. Por favor, registre mascotas primero.';
        return;
    }
    
    if (owners.length === 0) {
        noListingMessage.style.display = 'block';
        noListingMessage.textContent = 'No hay dueños registrados en el sistema.';
        return;
    }
    
    noListingMessage.style.display = 'none';
    
    var sortedPets = pets.slice().sort(function(a, b) {
        var nameA = getOwnerName(a.dueno).toLowerCase();
        var nameB = getOwnerName(b.dueno).toLowerCase();
        return nameA.localeCompare(nameB);
    });
    
    sortedPets.forEach(function(pet) {
        var row = document.createElement('tr');
        var ownerName = getOwnerName(pet.dueno);
        
        row.innerHTML = '<td>' + ownerName + '</td>' +
            '<td>' + pet.nombre + '</td>' +
            '<td>' + pet.tipo + '</td>' +
            '<td>' + formatDate(pet.fechaNacimiento) + '</td>';
        
        listingTableBody.appendChild(row);
    });
}

function refreshListing() {
    loadData();
    renderListing();
}

window.addEventListener('focus', function() {
    refreshListing();
});