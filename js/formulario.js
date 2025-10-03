// formulario.js - Manejo del formulario de pacientes
import { mostrarAlerta } from './ui.js';
import { guardarPaciente, cargarPacientes } from './storage.js';
import { actualizarEstadisticas } from './estadisticas.js';
import { mostrarPacientes } from './pacientes.js';

// Función para inicializar el formulario
export const initFormulario = () => {
    const formulario = document.querySelector('#formulario-paciente');
    
    if (formulario) {
        formulario.addEventListener('submit', validarFormulario);
    }
};

// Función para validar el formulario
const validarFormulario = (e) => {
    e.preventDefault();
    
    // Obtener el formulario que disparó el evento
    const formulario = e.target;
    
    // Obtener valores del formulario
    const mascota = document.querySelector('#mascota').value.trim();
    const propietario = document.querySelector('#propietario').value.trim();
    const email = document.querySelector('#email').value.trim();
    const alta = document.querySelector('#alta').value.trim();
    const sintomas = document.querySelector('#sintomas').value.trim();
    const tipo = document.querySelector('#tipo').value.trim();
    
    // Validar que todos los campos estén completos
    if ([mascota, propietario, email, alta, sintomas, tipo].includes('')) {
        mostrarAlerta('Todos los campos son obligatorios', 'error');
        return;
    }
    
    // Validar email
    const validarEmail = (email) => {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    };
    
    if (!validarEmail(email)) {
        mostrarAlerta('Email no válido', 'error');
        return;
    }
    
    // Crear objeto de paciente
    const paciente = {
        id: Date.now(),
        mascota,
        propietario,
        email,
        alta,
        sintomas,
        tipo
    };
    
    // Guardar paciente
    guardarPaciente(paciente);
    
    // Limpiar formulario
    formulario.reset();
    
    // Actualizar lista de pacientes - Aseguramos que se muestre inmediatamente
    const pacientesActualizados = cargarPacientes();
    mostrarPacientes(pacientesActualizados);
    
    // Actualizar estadísticas
    actualizarEstadisticas(pacientesActualizados);
    
    // Mostrar mensaje de éxito después de actualizar la UI
    setTimeout(() => {
        mostrarAlerta('Paciente agregado correctamente', 'success');
    }, 100);
};