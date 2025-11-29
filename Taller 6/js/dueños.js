var owners = [];
var editingIndex = -1;

var ownerForm = document.getElementById('ownerForm');
var idDuenoInput = document.getElementById('idDueno');
var nombreDuenoInput = document.getElementById('nombreDueno');
var correoDuenoInput = document.getElementById('correoDueno');
var telefonoDuenoInput = document.getElementById('telefonoDueno');
var direccionDuenoInput = document.getElementById('direccionDueno');
var cancelEditBtn = document.getElementById('cancelEditOwner');
var formMessage = document.getElementById('formMessageOwner');
var ownersTableBody = document.querySelector('#ownersTable tbody');
var noOwnersMessage = document.getElementById('noOwnersMessage');

var errorIdDueno = document.getElementById('errorIdDueno');
var errorNombreDueno = document.getElementById('errorNombreDueno');
var errorCorreoDueno = document.getElementById('errorCorreoDueno');
var errorTelefonoDueno = document.getElementById('errorTelefonoDueno');

window.addEventListener('DOMContentLoaded', function() {
    loadOwners();
    renderOwners();
});

function loadOwners() {
    var stored = localStorage.getItem('owners');
    if (stored) {
        owners = JSON.parse(stored);
    }
}

function saveOwners() {
    localStorage.setItem('owners', JSON.stringify(owners));
}

function validateId(id, currentIndex) {
    if (currentIndex === undefined) currentIndex = -1;
    
    errorIdDueno.textContent = '';
    
    if (!id || id.trim() === '') {
        errorIdDueno.textContent = 'La identificación es obligatoria';
        return false;
    }
    
    var alphanumericRegex = /^[a-zA-Z0-9-]+$/;
    if (!alphanumericRegex.test(id)) {
        errorIdDueno.textContent = 'Solo se permiten letras, números y guiones';
        return false;
    }
    
    var exists = owners.some(function(owner, index) {
        return owner.id === id && index !== currentIndex;
    });
    
    if (exists) {
        errorIdDueno.textContent = 'Esta identificación ya está registrada';
        return false;
    }
    
    return true;
}

function validateName(name) {
    errorNombreDueno.textContent = '';
    
    if (!name || name.trim() === '') {
        errorNombreDueno.textContent = 'El nombre es obligatorio';
        return false;
    }
    
    var nameRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
    if (!nameRegex.test(name)) {
        errorNombreDueno.textContent = 'Solo se permiten letras y espacios';
        return false;
    }
    
    return true;
}

function validateEmail(email) {
    errorCorreoDueno.textContent = '';
    
    if (!email || email.trim() === '') {
        errorCorreoDueno.textContent = 'El correo es obligatorio';
        return false;
    }
    
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        errorCorreoDueno.textContent = 'Formato de correo inválido';
        return false;
    }
    
    return true;
}

function validatePhone(phone) {
    errorTelefonoDueno.textContent = '';
    
    if (phone && phone.trim() !== '') {
        var phoneRegex = /^\d{8,15}$/;
        if (!phoneRegex.test(phone)) {
            errorTelefonoDueno.textContent = 'Debe tener entre 8 y 15 dígitos';
            return false;
        }
    }
    
    return true;
}

ownerForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    var id = idDuenoInput.value.trim();
    var nombre = nombreDuenoInput.value.trim();
    var correo = correoDuenoInput.value.trim();
    var telefono = telefonoDuenoInput.value.trim();
    var direccion = direccionDuenoInput.value.trim();
    
    var isValidId = validateId(id, editingIndex);
    var isValidName = validateName(nombre);
    var isValidEmail = validateEmail(correo);
    var isValidPhone = validatePhone(telefono);
    
    if (!isValidId || !isValidName || !isValidEmail || !isValidPhone) {
        return;
    }
    
    var owner = {
        id: id,
        nombre: nombre,
        correo: correo,
        telefono: telefono || 'No especificado',
        direccion: direccion || 'No especificada'
    };
    
    if (editingIndex === -1) {
        owners.push(owner);
        showMessage('Dueño agregado exitosamente', 'success');
    } else {
        owners[editingIndex] = owner;
        showMessage('Dueño actualizado exitosamente', 'success');
        editingIndex = -1;
        cancelEditBtn.style.display = 'none';
    }
    
    saveOwners();
    renderOwners();
    ownerForm.reset();
    clearErrors();
});

cancelEditBtn.addEventListener('click', function() {
    editingIndex = -1;
    ownerForm.reset();
    clearErrors();
    cancelEditBtn.style.display = 'none';
    showMessage('', '');
});

function clearErrors() {
    errorIdDueno.textContent = '';
    errorNombreDueno.textContent = '';
    errorCorreoDueno.textContent = '';
    errorTelefonoDueno.textContent = '';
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

function renderOwners() {
    ownersTableBody.innerHTML = '';
    
    if (owners.length === 0) {
        noOwnersMessage.style.display = 'block';
        return;
    }
    
    noOwnersMessage.style.display = 'none';
    
    owners.forEach(function(owner, index) {
        var row = document.createElement('tr');
        row.innerHTML = '<td>' + owner.id + '</td>' +
            '<td>' + owner.nombre + '</td>' +
            '<td>' + owner.correo + '</td>' +
            '<td>' + owner.telefono + '</td>' +
            '<td>' + owner.direccion + '</td>' +
            '<td>' +
                '<div class="action-buttons">' +
                    '<button class="btn-edit" onclick="editOwner(' + index + ')">Editar</button>' +
                    '<button class="btn-delete" onclick="deleteOwner(' + index + ')">Eliminar</button>' +
                '</div>' +
            '</td>';
        ownersTableBody.appendChild(row);
    });
}

function editOwner(index) {
    editingIndex = index;
    var owner = owners[index];
    
    idDuenoInput.value = owner.id;
    nombreDuenoInput.value = owner.nombre;
    correoDuenoInput.value = owner.correo;
    telefonoDuenoInput.value = owner.telefono === 'No especificado' ? '' : owner.telefono;
    direccionDuenoInput.value = owner.direccion === 'No especificada' ? '' : owner.direccion;
    
    cancelEditBtn.style.display = 'inline-block';
    showMessage('Editando dueño...', 'success');
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function deleteOwner(index) {
    if (confirm('¿Está seguro de eliminar este dueño?')) {
        var ownerId = owners[index].id;
        
        var pets = JSON.parse(localStorage.getItem('pets') || '[]');
        var hasPets = pets.some(function(pet) {
            return pet.dueno === ownerId;
        });
        
        if (hasPets) {
            alert('No se puede eliminar este dueño porque tiene mascotas asignadas');
            return;
        }
        
        owners.splice(index, 1);
        saveOwners();
        renderOwners();
        showMessage('Dueño eliminado exitosamente', 'success');
    }
}