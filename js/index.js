const URL = 'http://www.raydelto.org/agenda.php';

function cargarContactos() {
    fetch(URL)
    .then(function(resultado){
        return resultado.json();
    })
    .then(function(contactos){
        console.log(contactos);
        mostrarContactos(contactos);
    })
    .catch(function(error){
        console.error('Error:', error);
    });
}

function mostrarContactos(contactos) {
    var divContactos = document.getElementById('divContactos');
    divContactos.innerHTML = '';
    
    contactos.forEach(function(contacto) {
        var contactoHTML = `
            <div class="contacto">
                ${contacto.nombre} ${contacto.apellido} - ${contacto.telefono}
            </div>
        `;
        divContactos.innerHTML += contactoHTML;
    });
}
//  para guardar nuevo contacto

function agregarContacto() {
    var contacto = {
        nombre: document.getElementById('nombre').value,
        apellido: document.getElementById('apellido').value,
        telefono: document.getElementById('telefono').value
    };
    
    fetch(URL, {
        method: 'POST',
        body: JSON.stringify(contacto)
    })
    .then(function() {
        // limpiar campos
        document.getElementById('nombre').value = '';
        document.getElementById('apellido').value = '';
        document.getElementById('telefono').value = '';
        
        // para recargar contactos
        cargarContactos();
    })
    .catch(function(error) {
        console.error('Error:', error);
    });
}