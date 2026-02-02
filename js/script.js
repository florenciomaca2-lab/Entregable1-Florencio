//Función Constantes y Variables

const gastos = [];
let continuar = true;

//Función de Entrada de datos
function perdirGasto() {
    let nombre = prompt("Ingresá el nombre del gasto");
    let monto = Number(prompt("Ingresá el monto del gasto:"));

    if (nombre !== "" && monto > 0) {
        gastos.push ({
            nombre: nombre,
            monto: monto
        });
        alert("Gasto agregado correctamente");
    } else {
        alert("Datos inválidos. Intentá nuevamente.");
    }
}

//Función de Procesamiento de datos
const calcularTotal = () => {
    let total = 0;
    
    for (let i = 0; i < gastos.length; i++) {
        total += gastos[i].monto;
    }
    
    return total;
};


//Función de Salida de datos
function mostrarResultado(total) {
    alert(
        "Resumen de gastos\n" +
        "Cantidad de gastos ingresados" + gastos.length + "\n" +
        "Total gastado: $" + total
    );
}

//Función principal (control simulador)
function iniciarSimulador () {
    alert("Bienvenido al simulador de gastos mensuales");

    while (continuar) {
        perdirGasto();
        continuar = confirm("Deseás ingresar otro gasto?");
    }

    const totalFinal = calcularTotal();
    mostrarResultado(totalFinal);

    console.log("Detalle de gastos", gastos);
    console.log("Total gastado:", totalFinal);
}

//Invocación
iniciarSimulador();