import inquirer from 'inquirer';
import chalk from 'chalk';

// Array donde guardamos las tareas
let tareas = [];

// Función principal - menú
async function menu() {
    console.log(chalk.cyan.bold('\n📋 GESTOR DE TAREAS\n'));

    const { opcion } = await inquirer.prompt([
        {
            type: 'list',
            name: 'opcion',
            message: '¿Qué deseas hacer?',
            choices: [
                '➕ Agregar tarea',
                '📄 Ver tareas',
                '✅ Completar tarea',
                '🗑️  Eliminar tarea',
                '🚪 Salir'
            ]
        }
    ]);

    // Según lo que elija, llamamos la función correspondiente
    switch (opcion) {
        case '➕ Agregar tarea':
            await agregarTarea();
            break;
        case '📄 Ver tareas':
            verTareas();
            break;
        case '✅ Completar tarea':
            await completarTarea();
            break;
        case '🗑️  Eliminar tarea':
            await eliminarTarea();
            break;
        case '🚪 Salir':
            console.log(chalk.yellow('\n👋 ¡Hasta luego!\n'));
            process.exit();
    }

    // Volvemos al menú después de cada acción
    await menu();
}

// Agregar una tarea
async function agregarTarea() {
    const { nombre } = await inquirer.prompt([
        {
            type: 'input',
            name: 'nombre',
            message: '¿Nombre de la tarea?',
            validate: (valor) => valor.trim() !== '' || 'El nombre no puede estar vacío'
        }
    ]);

    tareas.push({ nombre, completada: false });
    console.log(chalk.green(`\n✅ Tarea "${nombre}" agregada!\n`));
}

// Ver todas las tareas
function verTareas() {
    if (tareas.length === 0) {
        console.log(chalk.red('\n❌ No hay tareas registradas.\n'));
        return;
    }

    console.log(chalk.cyan('\n📋 Lista de tareas:'));
    tareas.forEach((tarea, index) => {
        const estado = tarea.completada
            ? chalk.green('✅ Completada')
            : chalk.yellow('⏳ Pendiente');
        console.log(`  ${index + 1}. ${tarea.nombre} - ${estado}`);
    });
    console.log('');
}

// Marcar tarea como completada
async function completarTarea() {
    if (tareas.length === 0) {
        console.log(chalk.red('\n❌ No hay tareas para completar.\n'));
        return;
    }

    const { tarea } = await inquirer.prompt([
        {
            type: 'list',
            name: 'tarea',
            message: '¿Qué tarea completaste?',
            choices: tareas.map(t => t.nombre)
        }
    ]);

    const encontrada = tareas.find(t => t.nombre === tarea);
    encontrada.completada = true;
    console.log(chalk.green(`\n🎉 ¡"${tarea}" marcada como completada!\n`));
}

// Eliminar una tarea
async function eliminarTarea() {
    if (tareas.length === 0) {
        console.log(chalk.red('\n❌ No hay tareas para eliminar.\n'));
        return;
    }

    const { tarea } = await inquirer.prompt([
        {
            type: 'list',
            name: 'tarea',
            message: '¿Qué tarea deseas eliminar?',
            choices: tareas.map(t => t.nombre)
        }
    ]);

    tareas = tareas.filter(t => t.nombre !== tarea);
    console.log(chalk.red(`\n🗑️  Tarea "${tarea}" eliminada.\n`));
}

// Iniciar el programa
menu();