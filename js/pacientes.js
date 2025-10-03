// pacientes.js - Manejo de la visualización y gestión de pacientes
import { confirmarEliminacion } from './ui.js';
import { eliminarPaciente } from './storage.js';
import { actualizarEstadisticas } from './estadisticas.js';

// Función para mostrar los pacientes en el DOM
export const mostrarPacientes = (pacientes) => {
    console.log('Actualizando lista de pacientes:', pacientes);
    
    const contenedor = document.querySelector('#pacientes-container');
    const titulo = document.querySelector('#titulo-pacientes');
    const textoInstruccion = document.querySelector('#texto-instruccion');
    
    if (!contenedor || !titulo || !textoInstruccion) {
        console.error('No se encontraron elementos del DOM necesarios');
        return;
    }
    
    // Limpiar el contenedor
    contenedor.innerHTML = '';
    
    // Actualizar título y texto según si hay pacientes o no
    if (!pacientes || pacientes.length === 0) {
        titulo.textContent = 'No hay pacientes';
        textoInstruccion.innerHTML = 'Comienza agregando pacientes <span class="text-primary">y aparecerán en este lugar</span>';
        return;
    } else {
        titulo.textContent = 'Listado de Pacientes';
        textoInstruccion.innerHTML = 'Administra tus <span class="text-primary">pacientes</span>';
    }
    
    // Crear un elemento para cada paciente
    pacientes.forEach(paciente => {
        const { id, mascota, propietario, email, alta, sintomas, tipo } = paciente;
        
        // Crear elemento de paciente
        const pacienteElement = document.createElement('div');
        pacienteElement.classList.add('card', 'paciente-card', 'mb-3', 'fade-in');
        pacienteElement.dataset.id = id;
        
        // Determinar ícono según el tipo de animal
        const getIcono = (tipo) => {
            switch(tipo) {
                case 'perro': return '🐕';
                case 'gato': return '🐈';
                case 'ave': return '🦜';
                case 'reptil': return '🦎';
                default: return '🐾';
            }
        };
        
        // Contenido HTML del paciente
        pacienteElement.innerHTML = `
            <div class="card-body">
                <div class="d-flex justify-content-between align-items-center mb-2">
                    <h5 class="card-title mb-0">${getIcono(tipo)} ${mascota}</h5>
                    <div>
                        <button class="btn btn-danger btn-action eliminar-paciente">
                            <i class="bi bi-trash"></i>
                        </button>
                    </div>
                </div>
                <p class="card-text"><strong>Propietario:</strong> ${propietario}</p>
                <p class="card-text"><strong>Email:</strong> ${email}</p>
                <p class="card-text"><strong>Fecha de Alta:</strong> ${formatearFecha(alta)}</p>
                <p class="card-text"><strong>Síntomas:</strong> ${sintomas}</p>
                <p class="card-text"><strong>Tipo:</strong> ${tipo.charAt(0).toUpperCase() + tipo.slice(1)}</p>
            </div>
        `;
        
        // Agregar evento para eliminar paciente
        const btnEliminar = pacienteElement.querySelector('.eliminar-paciente');
        btnEliminar.addEventListener('click', () => {
            confirmarEliminacion(id, (id) => {
                const pacientesActualizados = eliminarPaciente(id);
                mostrarPacientes(pacientesActualizados);
                actualizarEstadisticas(pacientesActualizados);
            });
        });
        
        // Agregar al contenedor
        contenedor.appendChild(pacienteElement);
    });
};

// Función para formatear fecha
const formatearFecha = (fecha) => {
    const opciones = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(fecha).toLocaleDateString('es-ES', opciones);
};