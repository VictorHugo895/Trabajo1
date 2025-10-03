// storage.js - Manejo del almacenamiento local

// Clave para almacenar los pacientes en localStorage
const PACIENTES_STORAGE_KEY = 'pacientes_veterinaria';

// Función para cargar pacientes desde localStorage
export const cargarPacientes = () => {
    // Obtener pacientes del localStorage o devolver un array vacío si no hay datos
    const pacientesJSON = localStorage.getItem(PACIENTES_STORAGE_KEY);
    return pacientesJSON ? JSON.parse(pacientesJSON) : [];
};

// Función para guardar un paciente
export const guardarPaciente = (paciente) => {
    // Cargar pacientes existentes
    const pacientes = cargarPacientes();
    
    // Agregar el nuevo paciente
    pacientes.push(paciente);
    
    // Guardar en localStorage
    guardarPacientes(pacientes);
};

// Función para guardar todos los pacientes
export const guardarPacientes = (pacientes) => {
    localStorage.setItem(PACIENTES_STORAGE_KEY, JSON.stringify(pacientes));
};

// Función para eliminar un paciente
export const eliminarPaciente = (id) => {
    // Cargar pacientes existentes
    const pacientes = cargarPacientes();
    
    // Filtrar para eliminar el paciente con el ID especificado
    const pacientesFiltrados = pacientes.filter(paciente => paciente.id !== id);
    
    // Guardar los pacientes actualizados
    guardarPacientes(pacientesFiltrados);
    
    // Devolver los pacientes actualizados
    return pacientesFiltrados;
};

// Función para editar un paciente
export const editarPaciente = (pacienteEditado) => {
    // Cargar pacientes existentes
    const pacientes = cargarPacientes();
    
    // Encontrar el índice del paciente a editar
    const indice = pacientes.findIndex(paciente => paciente.id === pacienteEditado.id);
    
    // Si se encuentra el paciente, actualizarlo
    if (indice !== -1) {
        pacientes[indice] = pacienteEditado;
        
        // Guardar los pacientes actualizados
        guardarPacientes(pacientes);
    }
    
    // Devolver los pacientes actualizados
    return pacientes;
};