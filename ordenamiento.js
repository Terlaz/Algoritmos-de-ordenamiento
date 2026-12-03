// 1. BUBBLE SORT: compara vecinos e intercambia si están desordenados
function bubbleSort(arreglo) {
  let copia = arreglo.slice();
  let n = copia.length;
  let pasos = [];

  for (let i = 0; i < n; i++) {
    let huboCambio = false;

    for (let j = 0; j < n - 1 - i; j++) {
      if (copia[j] > copia[j + 1]) {
        let temporal = copia[j];
        copia[j] = copia[j + 1];
        copia[j + 1] = temporal;
        huboCambio = true;
        pasos.push(
          "Pasada " + (i + 1) + ": intercambia " + copia[j + 1] + " y " + copia[j] +
          " -> [" + copia.join(", ") + "]"
        );
      }
    }

    if (!huboCambio) {
      pasos.push("Pasada " + (i + 1) + ": sin cambios, el arreglo ya está ordenado.");
      break;
    }
  }

  return { resultado: copia, pasos: pasos };
}

// 2. SELECTION SORT: busca el menor valor y lo coloca en su posición
function selectionSort(arreglo) {
  let copia = arreglo.slice();
  let n = copia.length;
  let pasos = [];

  for (let i = 0; i < n - 1; i++) {
    let indiceMenor = i;

    for (let j = i + 1; j < n; j++) {
      if (copia[j] < copia[indiceMenor]) {
        indiceMenor = j;
      }
    }

    let valorElegido = copia[indiceMenor];
    let temporal = copia[i];
    copia[i] = copia[indiceMenor];
    copia[indiceMenor] = temporal;

    pasos.push(
      "Posición " + i + ": el menor restante es " + valorElegido +
      ", se coloca al frente -> [" + copia.join(", ") + "]"
    );
  }

  return { resultado: copia, pasos: pasos };
}

// 3. INSERTION SORT: inserta cada elemento en su lugar dentro de la parte ordenada
function insertionSort(arreglo) {
  let copia = arreglo.slice();
  let pasos = [];

  for (let i = 1; i < copia.length; i++) {
    let actual = copia[i];
    let j = i - 1;

    while (j >= 0 && copia[j] > actual) {
      copia[j + 1] = copia[j];
      j--;
    }

    copia[j + 1] = actual;
    pasos.push(
      "Toma el valor " + actual + " y lo inserta en la posición " + (j + 1) +
      " -> [" + copia.join(", ") + "]"
    );
  }

  return { resultado: copia, pasos: pasos };
}

// 4. MERGE SORT: divide el arreglo a la mitad, ordena y mezcla
function mergeSort(arreglo) {
  let pasos = [];

  function dividirYMezclar(subArreglo) {
    if (subArreglo.length <= 1) {
      return subArreglo.slice();
    }

    let mitad = Math.floor(subArreglo.length / 2);
    let parteIzq = subArreglo.slice(0, mitad);
    let parteDer = subArreglo.slice(mitad);

    pasos.push(
      "Divide [" + subArreglo.join(", ") + "] en [" +
      parteIzq.join(", ") + "] y [" + parteDer.join(", ") + "]"
    );

    let izquierda = dividirYMezclar(parteIzq);
    let derecha = dividirYMezclar(parteDer);

    return mezclar(izquierda, derecha, pasos);
  }

  let ordenado = dividirYMezclar(arreglo);
  return { resultado: ordenado, pasos: pasos };
}

function mezclar(izquierda, derecha, pasos) {
  let resultado = [];
  let i = 0;
  let j = 0;

  while (i < izquierda.length && j < derecha.length) {
    if (izquierda[i] <= derecha[j]) {
      resultado.push(izquierda[i]);
      i++;
    } else {
      resultado.push(derecha[j]);
      j++;
    }
  }

  while (i < izquierda.length) {
    resultado.push(izquierda[i]);
    i++;
  }

  while (j < derecha.length) {
    resultado.push(derecha[j]);
    j++;
  }

  pasos.push(
    "Mezcla [" + izquierda.join(", ") + "] + [" + derecha.join(", ") +
    "] -> [" + resultado.join(", ") + "]"
  );

  return resultado;
}

// 5. QUICK SORT: elige un pivote y separa menores y mayores
function quickSort(arreglo) {
  let pasos = [];

  function ordenarRapido(subArreglo) {
    if (subArreglo.length <= 1) {
      return subArreglo.slice();
    }

    let pivote = subArreglo[subArreglo.length - 1];
    let menores = [];
    let iguales = [];
    let mayores = [];

    for (let i = 0; i < subArreglo.length; i++) {
      if (subArreglo[i] < pivote) {
        menores.push(subArreglo[i]);
      } else if (subArreglo[i] > pivote) {
        mayores.push(subArreglo[i]);
      } else {
        iguales.push(subArreglo[i]);
      }
    }

    pasos.push(
      "Pivote " + pivote + ": menores [" + menores.join(", ") +
      "] | iguales [" + iguales.join(", ") +
      "] | mayores [" + mayores.join(", ") + "]"
    );

    return ordenarRapido(menores).concat(iguales, ordenarRapido(mayores));
  }

  let ordenado = ordenarRapido(arreglo);
  return { resultado: ordenado, pasos: pasos };
}

// 6. COUNTING SORT: cuenta repeticiones de enteros no negativos
function countingSort(arreglo) {
  if (arreglo.length === 0) {
    return { resultado: [], pasos: [] };
  }

  let pasos = [];
  let maximo = arreglo[0];

  for (let i = 1; i < arreglo.length; i++) {
    if (arreglo[i] > maximo) {
      maximo = arreglo[i];
    }
  }
  pasos.push("Valor máximo encontrado: " + maximo + " (crea tabla de conteo de 0 a " + maximo + ")");

  let conteo = new Array(maximo + 1).fill(0);
  for (let i = 0; i < arreglo.length; i++) {
    conteo[arreglo[i]]++;
  }

  let resumenConteo = [];
  for (let valor = 0; valor < conteo.length; valor++) {
    if (conteo[valor] > 0) {
      resumenConteo.push(valor + " (x" + conteo[valor] + ")");
    }
  }
  pasos.push("Frecuencias encontradas: " + resumenConteo.join(", "));

  let ordenado = [];
  for (let valor = 0; valor < conteo.length; valor++) {
    for (let c = 0; c < conteo[valor]; c++) {
      ordenado.push(valor);
    }
  }
  pasos.push("Reconstruye el arreglo en orden -> [" + ordenado.join(", ") + "]");

  return { resultado: ordenado, pasos: pasos };
}

// 7. RADIX SORT: ordena dígito por dígito (unidades, decenas, centenas...)
function radixSort(arreglo) {
  if (arreglo.length === 0) {
    return { resultado: [], pasos: [] };
  }

  let copia = arreglo.slice();
  let pasos = [];
  let maximo = copia[0];

  for (let i = 1; i < copia.length; i++) {
    if (copia[i] > maximo) {
      maximo = copia[i];
    }
  }

  let exp = 1;
  while (Math.floor(maximo / exp) > 0) {
    let nombrePosicion = "posición " + exp;
    if (exp === 1) nombrePosicion = "unidades (1)";
    if (exp === 10) nombrePosicion = "decenas (10)";
    if (exp === 100) nombrePosicion = "centenas (100)";

    copia = ordenarPorDigito(copia, exp);
    pasos.push("Ordena por " + nombrePosicion + " -> [" + copia.join(", ") + "]");
    exp = exp * 10;
  }

  return { resultado: copia, pasos: pasos };
}

function ordenarPorDigito(arreglo, exp) {
  let cubetas = [[], [], [], [], [], [], [], [], [], []];

  for (let i = 0; i < arreglo.length; i++) {
    let digito = Math.floor(arreglo[i] / exp) % 10;
    cubetas[digito].push(arreglo[i]);
  }

  let resultado = [];
  for (let d = 0; d < 10; d++) {
    for (let k = 0; k < cubetas[d].length; k++) {
      resultado.push(cubetas[d][k]);
    }
  }

  return resultado;
}

// Leer números del input y mostrar el resultado + paso a paso en pantalla
function ejecutarAlgoritmo(tipo) {
  let textoEntrada = document.getElementById("entradaNumeros").value;
  let partes = textoEntrada.split(",");
  let numeros = [];

  for (let i = 0; i < partes.length; i++) {
    let limpio = Number(partes[i].trim());
    if (!Number.isNaN(limpio) && partes[i].trim() !== "") {
      numeros.push(limpio);
    }
  }

  let salida = document.getElementById("salida");
  if (numeros.length === 0) {
    salida.textContent = "Ingresa al menos un número válido separado por coma.";
    return;
  }

  if (tipo === "counting" || tipo === "radix") {
    for (let i = 0; i < numeros.length; i++) {
      if (numeros[i] < 0 || !Number.isInteger(numeros[i])) {
        salida.innerHTML =
          "<p><span class='text-sky-300 font-semibold'>Aviso:</span> " +
          (tipo === "counting" ? "Counting Sort" : "Radix Sort") +
          " en este ejemplo funciona con números enteros mayores o iguales a 0.</p>";
        return;
      }
    }
  }

  let datos = { resultado: [], pasos: [] };
  let nombre = "";
  let ejemploReal = "";

  if (tipo === "bubble") {
    nombre = "Bubble Sort";
    datos = bubbleSort(numeros);
    ejemploReal = "Revisar fila de estudiantes por estatura intercambiando parejas adyacentes.";
  } else if (tipo === "selection") {
    nombre = "Selection Sort";
    datos = selectionSort(numeros);
    ejemploReal = "Elegir la carta más baja de un mazo y ponerla al inicio en cada ronda.";
  } else if (tipo === "insertion") {
    nombre = "Insertion Sort";
    datos = insertionSort(numeros);
    ejemploReal = "Ordenar cartas en la mano insertando cada nueva carta en su sitio.";
  } else if (tipo === "merge") {
    nombre = "Merge Sort";
    datos = mergeSort(numeros);
    ejemploReal = "Dividir pilas de exámenes entre dos personas, ordenar cada parte y unir.";
  } else if (tipo === "quick") {
    nombre = "Quick Sort";
    datos = quickSort(numeros);
    ejemploReal = "Separar productos por debajo y por encima de un precio de referencia.";
  } else if (tipo === "counting") {
    nombre = "Counting Sort";
    datos = countingSort(numeros);
    ejemploReal = "Contar calificaciones enteras del 0 al 100 para listarlas rápido.";
  } else if (tipo === "radix") {
    nombre = "Radix Sort";
    datos = radixSort(numeros);
    ejemploReal = "Clasificar códigos o facturas agrupando primero por último dígito.";
  }

  let listaPasosHTML = "";
  if (datos.pasos.length === 0) {
    listaPasosHTML = "<li class='text-slate-400'>El arreglo ya estaba ordenado desde el inicio.</li>";
  } else {
    for (let i = 0; i < datos.pasos.length; i++) {
      listaPasosHTML +=
        "<li class='bg-slate-900/80 px-3 py-1.5 rounded border border-slate-800'>" +
        "<span class='text-sky-400 font-semibold'>Paso " + (i + 1) + ":</span> " +
        datos.pasos[i] +
        "</li>";
    }
  }

  salida.innerHTML =
    "<p><span class='text-sky-300 font-semibold'>Algoritmo:</span> " + nombre + "</p>" +
    "<p><span class='text-sky-300 font-semibold'>Original:</span> [" + numeros.join(", ") + "]</p>" +
    "<p><span class='text-sky-300 font-semibold'>Ordenado:</span> [" + datos.resultado.join(", ") + "]</p>" +
    "<p><span class='text-sky-300 font-semibold'>Ejemplo de la vida real:</span> " + ejemploReal + "</p>" +
    "<div class='pt-3 mt-3 border-t border-slate-800'>" +
      "<p class='text-sky-300 font-semibold mb-2'>Paso a paso de la ejecución (" + datos.pasos.length + " pasos):</p>" +
      "<ol class='space-y-1.5 text-xs sm:text-sm text-slate-200'>" + listaPasosHTML + "</ol>" +
    "</div>";
}