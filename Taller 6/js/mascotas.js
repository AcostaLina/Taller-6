
var pets = [];
var owners = [];
var editingIndex = -1;


var petForm = document.getElementById('petForm');
var idMascotaInput = document.getElementById('idMascota');
var nombreMascotaInput = document.getElementById('nombreMascota');
var tipoMascotaSelect = document.getElementById('tipoMascota');
var fechaNacimientoInput = document.getElementById('fechaNacimiento');
var duenoAsignadoSelect = document.getElementById('duenoAsignado');
var cancelEditBtn = document.getElementById('cancelEditPet');
var formMessage = document.getElementById('formMessagePet');
var petsTableBody = document.querySelector('#petsTable tbody');
var noPetsMessage = document.getElementById('noPetsMessage');

var errorIdMascota = document.getElementById('errorIdMascota');
var errorNombreMascota = document.getElementById('errorNombreMascota');
var errorTipoMascota = document.getElementById('errorTipoMascota');
var errorFechaNacimiento = document.getElementById('errorFechaNacimiento');
var errorDuenoAsignado = document.getElementById('errorDuenoAsignado');

window.addEventListener('DOMContentLoaded', function() {
    loadPets();
    loadOwners();
    loadOwnersSelect();
    renderPets();
});


function loadPets() {
    var stored = localStorage.getItem('pets');
    if (stored) {
        pets = JSON.parse(stored);
    }
}


function loadOwners() {
    var stored = localStorage.getItem('owners');
    if (stored) {
        owners = JSON.parse(stored);
    }
}


function savePets() {
    localStorage.setItem('pets', JSON.stringify(pets));
}

function loadOwnersSelect() {
    duenoAsignadoSelect.innerHTML = '<option value="">Seleccione un dueño</option>';
    
    if (owners.length === 0) {
        var option = document.createElement('option');
        option.value = '';
        option.textContent = 'No hay dueños registrados';
        option.disabled = true;
        duenoAsignadoSelect.appendChild(option);
        return;
    }
    
    owners.forEach(function(owner) {
        var option = document.createElement('option');
        option.value = owner.id;
        option.textContent = owner.nombre + ' (' + owner.id + ')';
        duenoAsignadoSelect.appendChild(option);
    });
}


function validatePetId(id, currentIndex) {
    if (currentIndex === undefined) currentIndex = -1;
    
    errorIdMascota.textContent = '';
    
    if (!id || id.trim() === '') {
        errorIdMascota.textContent = 'La identificación es obligatoria';
        return false;
    }
    
  
    var alphanumericRegex = /^[a-zA-Z0-9-]+$/;
    if (!alphanumericRegex.test(id)) {
        errorIdMascota.textContent = 'Solo se permiten letras, números y guiones';
        return false;
    }
  
    var exists = pets.some(function(pet, index) {
        return pet.id === id && index !== currentIndex;
    });
    
    if (exists) {
        errorIdMascota.textContent = 'Esta identificación ya está registrada';
        return false;
    }
    
    return true;
}


function validatePetName(name) {
    errorNombreMascota.textContent = '';
    
    if (!name || name.trim() === '') {
        errorNombreMascota.textContent = 'El nombre es obligatorio';
        return false;
    }
    
 
    var nameRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
    if (!nameRegex.test(name)) {
        errorNombreMascota.textContent = 'Solo se permiten letras y espacios';
        return false;
    }
    
    return true;
}


function validatePetType(type) {
    errorTipoMascota.textContent = '';
    
    if (!type || type === '') {
        errorTipoMascota.textContent = 'Debe seleccionar un tipo de mascota';
        return false;
    }
    
    return true;
}


function validateBirthDate(date) {
    errorFechaNacimiento.textContent = '';
    
    if (!date || date.trim() === '') {
        errorFechaNacimiento.textContent = 'La fecha de nacimiento es obligatoria';
        return false;
    }
    
    var birthDate = new Date(date);
    var today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (birthDate > today) {
        errorFechaNacimiento.textContent = 'La fecha no puede ser futura';
        return false;
    }
    
    return true;
}


function validateOwner(ownerId) {
    errorDuenoAsignado.textContent = '';
    
    if (!ownerId || ownerId === '') {
        errorDuenoAsignado.textContent = 'Debe seleccionar un dueño';
        return false;
    }
    
    var ownerExists = owners.some(function(owner) {
        return owner.id === ownerId;
    });
    
    if (!ownerExists) {
        errorDuenoAsignado.textContent = 'El dueño seleccionado no existe';
        return false;
    }
    
    return true;
}

petForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    var id = idMascotaInput.value.trim();
    var nombre = nombreMascotaInput.value.trim();
    var tipo = tipoMascotaSelect.value;
    var fechaNacimiento = fechaNacimientoInput.value;
    var dueno = duenoAsignadoSelect.value;
    
 
    var isValidId = validatePetId(id, editingIndex);
    var isValidName = validatePetName(nombre);
    var isValidType = validatePetType(tipo);
    var isValidDate = validateBirthDate(fechaNacimiento);
    var isValidOwner = validateOwner(dueno);
    
    if (!isValidId || !isValidName || !isValidType || !isValidDate || !isValidOwner) {
        return;
    }
    
   
    var ownerData = owners.find(function(owner) {
        return owner.id === dueno;
    });
    var duenoNombre = ownerData ? ownerData.nombre : 'Desconocido';
    
    var pet = {
        id: id,
        nombre: nombre,
        tipo: tipo,
        fechaNacimiento: fechaNacimiento,
        dueno: dueno,
        duenoNombre: duenoNombre
    };
    
    if (editingIndex === -1) {
        
        pets.push(pet);
        showMessage('Mascota agregada exitosamente', 'success');
    } else {
        
        pets[editingIndex] = pet;
        showMessage('Mascota actualizada exitosamente', 'success');
        editingIndex = -1;
        cancelEditBtn.style.display = 'none';
    }
    
    savePets();
    renderPets();
    petForm.reset();
    clearErrors();
});


cancelEditBtn.addEventListener('click', function() {
    editingIndex = -1;
    petForm.reset();
    clearErrors();
    cancelEditBtn.style.display = 'none';
    showMessage('', '');
});


function clearErrors() {
    errorIdMascota.textContent = '';
    errorNombreMascota.textContent = '';
    errorTipoMascota.textContent = '';
    errorFechaNacimiento.textContent = '';
    errorDuenoAsignado.textContent = '';
}


function showMessage(message, type) {
    formMessage.textContent = message;
    formMessage.className = 'global-message ' + type;
    
    if (message) {
        setTimeout(function() {
            formMessage.textContent = '';
            formMessage.className = 'global-message';
        }, 3000);
    }
}


function formatDate(dateString) {
    var date = new Date(dateString + 'T00:00:00');
    var day = String(date.getDate()).padStart(2, '0');
    var month = String(date.getMonth() + 1).padStart(2, '0');
    var year = date.getFullYear();
    return day + '/' + month + '/' + year;
}


function renderPets() {
    petsTableBody.innerHTML = '';
    
    if (pets.length === 0) {
        noPetsMessage.style.display = 'block';
        return;
    }
    
    noPetsMessage.style.display = 'none';
    
    pets.forEach(function(pet, index) {
        var row = document.createElement('tr');
        row.innerHTML = '<td>' + pet.id + '</td>' +
            '<td>' + pet.nombre + '</td>' +
            '<td>' + pet.tipo + '</td>' +
            '<td>' + formatDate(pet.fechaNacimiento) + '</td>' +
            '<td>' + pet.duenoNombre + '</td>' +
            '<td>' +
                '<div class="action-buttons">' +
                    '<button class="btn-edit" onclick="editPet(' + index + ')">Editar</button>' +
                    '<button class="btn-delete" onclick="deletePet(' + index + ')">Eliminar</button>' +
                '</div>' +
            '</td>';
        petsTableBody.appendChild(row);
    });
}


function editPet(index) {
    editingIndex = index;
    var pet = pets[index];
    
    idMascotaInput.value = pet.id;
    nombreMascotaInput.value = pet.nombre;
    tipoMascotaSelect.value = pet.tipo;
    fechaNacimientoInput.value = pet.fechaNacimiento;
    duenoAsignadoSelect.value = pet.dueno;
    
    cancelEditBtn.style.display = 'inline-block';
    showMessage('Editando mascota...', 'success');
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function deletePet(index) {
    if (confirm('¿Está seguro de eliminar esta mascota?')) {
        pets.splice(index, 1);
        savePets();
        renderPets();
        showMessage('Mascota eliminada exitosamente', 'success');
    }
}