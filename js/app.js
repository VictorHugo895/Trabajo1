// app.js - Archivo principal que importa los módulos

import { initFormulario } from './formulario.js';
import { initUI } from './ui.js';
import { cargarPacientes } from './storage.js';
import { actualizarEstadisticas } from './estadisticas.js';

// Función para inicializar la aplicación
const iniciarApp = () => {
    // Inicializar la interfaz de usuario
    initUI();
    
    // Inicializar el formulario
    initFormulario();
    
    // Cargar pacientes del localStorage
    const pacientes = cargarPacientes();
    
    // Actualizar estadísticas
    actualizarEstadisticas(pacientes);
};

// Iniciar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', iniciarApp);