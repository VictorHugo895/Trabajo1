// estadisticas.js - Manejo de estadísticas de pacientes

// Función para actualizar las estadísticas en el DOM
export const actualizarEstadisticas = (pacientes) => {
    // Obtener elementos del DOM
    const totalPacientes = document.querySelector('#total-pacientes');
    const totalPerros = document.querySelector('#total-perros');
    const totalGatos = document.querySelector('#total-gatos');
    const totalOtros = document.querySelector('#total-otros');
    
    // Calcular estadísticas
    const calcularEstadisticas = (pacientes) => {
        // Total de pacientes
        const total = pacientes.length;
        
        // Contar por tipo usando programación funcional
        const contarPorTipo = (tipo) => 
            pacientes.filter(paciente => paciente.tipo === tipo).length;
        
        // Contar cada tipo
        const perros = contarPorTipo('perro');
        const gatos = contarPorTipo('gato');
        const otros = total - perros - gatos;
        
        return { total, perros, gatos, otros };
    };
    
    // Obtener estadísticas
    const { total, perros, gatos, otros } = calcularEstadisticas(pacientes);
    
    // Actualizar el DOM con animación
    const animarContador = (elemento, valor) => {
        let actual = parseInt(elemento.textContent);
        const incremento = Math.ceil((valor - actual) / 10);
        
        const animar = () => {
            actual += incremento;
            
            if ((incremento > 0 && actual >= valor) || (incremento < 0 && actual <= valor)) {
                elemento.textContent = valor;
            } else {
                elemento.textContent = actual;
                requestAnimationFrame(animar);
            }
        };
        
        animar();
    };
    
    // Aplicar animación a cada contador
    animarContador(totalPacientes, total);
    animarContador(totalPerros, perros);
    animarContador(totalGatos, gatos);
    animarContador(totalOtros, otros);
};