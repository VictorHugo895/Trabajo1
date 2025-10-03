// ui.js - Manejo de la interfaz de usuario
import { cargarPacientes } from './storage.js';
import { mostrarPacientes } from './pacientes.js';

// Función para inicializar la interfaz de usuario
export const initUI = () => {
    // Inicializar el modo oscuro
    initDarkMode();
    
    // Mostrar pacientes al cargar la página
    const pacientes = cargarPacientes();
    mostrarPacientes(pacientes);
};

// Función para mostrar alertas usando SweetAlert
export const mostrarAlerta = (mensaje, tipo) => {
    // Configuración de SweetAlert según el tipo de alerta
    const configuracion = {
        title: tipo === 'error' ? 'Error' : 'Éxito',
        text: mensaje,
        icon: tipo,
        confirmButtonText: 'Aceptar',
        confirmButtonColor: tipo === 'error' ? '#dc3545' : '#6366f1',
        timer: 3000,
        timerProgressBar: true
    };
    
    // Mostrar la alerta
    Swal.fire(configuracion);
};

// Función para confirmar eliminación
export const confirmarEliminacion = (id, callback) => {
    Swal.fire({
        title: '¿Estás seguro?',
        text: "No podrás revertir esta acción",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#dc3545',
        cancelButtonColor: '#6c757d',
        confirmButtonText: 'Sí, eliminar',
        cancelButtonText: 'Cancelar'
    }).then((result) => {
        if (result.isConfirmed) {
            callback(id);
            Swal.fire(
                'Eliminado',
                'El paciente ha sido eliminado',
                'success'
            );
        }
    });
};

// Función para inicializar el modo oscuro
const initDarkMode = () => {
    const toggleBtn = document.querySelector('#toggleTheme');
    
    // Verificar si hay una preferencia guardada
    const darkMode = localStorage.getItem('darkMode') === 'true';
    
    // Aplicar modo oscuro si está guardado
    if (darkMode) {
        document.body.classList.add('dark-mode');
        toggleBtn.innerHTML = '<i class="bi bi-sun"></i> Modo Claro';
    }
    
    // Evento para cambiar el modo
    toggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        
        // Guardar preferencia
        const isDarkMode = document.body.classList.contains('dark-mode');
        localStorage.setItem('darkMode', isDarkMode);
        
        // Cambiar texto del botón
        toggleBtn.innerHTML = isDarkMode ? 
            '<i class="bi bi-sun"></i> Modo Claro' : 
            '<i class="bi bi-moon-stars"></i> Modo Oscuro';
    });
};