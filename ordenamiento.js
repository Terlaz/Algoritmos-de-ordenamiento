// 1. BUBBLE SORT: compara elementos vecinos y los intercambia si están desordenados
function bubbleSort(arreglo) {
  let copia = arreglo.slice();
  let n = copia.length;
  let pasos = [];

  for (let i = 0; i < n; i++) {
    let huboCambio = false;

    for (let j = 0; j < n - 1 - i; j++) {
      if (copia[j] > copia[j + 1]) {
        let mayor = copia[j];
        let menor = copia[j + 1];

        let temporal = copia[j];
        copia[j] = copia[j + 1];
        copia[j + 1] = temporal;
        huboCambio = true;

        pasos.push({
          arregloTexto: "[" + copia.join(", ") + "]",
          descripcion:
            "Compara los vecinos " + mayor + " y " + menor +
            "; como " + mayor + " es mayor, intercambian lugar para que el valor más alto avance hacia el final en la pasada " + (i + 1) + "."
        });
      }
    }

    if (!huboCambio) {
      pasos.push({
        arregloTexto: "[" + copia.join(", ") + "]",
        descripcion:
          "Recorre los elementos restantes sin encontrar pares desordenados; el algoritmo puede detenerse antes porque todo ya está en orden."
      });
      break;
    }
  }

  return { resultado: copia, pasos: pasos };
}

// 2. SELECTION SORT: busca el menor valor sin ordenar y lo coloca al inicio de esa sección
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

    let valorMenor = copia[indiceMenor];
    let valorActual = copia[i];

    let temporal = copia[i];
    copia[i] = copia[indiceMenor];
    copia[indiceMenor] = temporal;

    pasos.push({
      arregloTexto: "[" + copia.join(", ") + "]",
      descripcion:
        "Revisa desde el índice " + i + " hasta el final, encuentra que " + valorMenor +
        " es el menor valor disponible y lo intercambia con " + valorActual + " para fijar la posición " + i + "."
    });
  }

  return { resultado: copia, pasos: pasos };
}

// 3. INSERTION SORT: toma cada elemento y lo ubica en su lugar dentro de la parte ya ordenada
function insertionSort(arreglo) {
  let copia = arreglo.slice();
  let pasos = [];

  for (let i = 1; i < copia.length; i++) {
    let actual = copia[i];
    let j = i - 1;
    let desplazados = 0;

    while (j >= 0 && copia[j] > actual) {
      copia[j + 1] = copia[j];
      j--;
      desplazados++;
    }

    copia[j + 1] = actual;

    pasos.push({
      arregloTexto: "[" + copia.join(", ") + "]",
      descripcion:
        "Toma el valor " + actual + ", desplaza " + desplazados +
        " elemento(s) mayor(es) hacia la derecha para abrir espacio y lo inserta en el índice " + (j + 1) +
        " manteniendo ordenada la sección izquierda."
    });
  }

  return { resultado: copia, pasos: pasos };
}

// 4. QUICK SORT: elige un pivote, separa menores y mayores, y repite de forma recursiva
function quickSort(arreglo) {
  let pasos = [];

  function ordenarRapido(subArreglo, nivel) {
    if (subArreglo.length <= 1) {
      if (subArreglo.length === 1) {
        pasos.push({
          arregloTexto: "[" + subArreglo.join(", ") + "]",
          descripcion:
            "Caso base en nivel " + nivel + ": una sublista de 1 solo elemento (" + subArreglo[0] + ") ya está ordenada por sí misma."
        });
      }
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

    pasos.push({
      arregloTexto: "Menores: [" + menores.join(", ") + "] | Pivote: [" + iguales.join(", ") + "] | Mayores: [" + mayores.join(", ") + "]",
      descripcion:
        "En el nivel " + nivel + " toma " + pivote + " como pivote sobre [" + subArreglo.join(", ") +
        "] y reparte los demás valores a la izquierda si son menores o a la derecha si son mayores antes de ordenar cada lado."
    });

    let izqOrdenada = ordenarRapido(menores, nivel + 1);
    let derOrdenada = ordenarRapido(mayores, nivel + 1);

    return izqOrdenada.concat(iguales, derOrdenada);
  }

  let ordenado = ordenarRapido(arreglo, 1);
  return { resultado: ordenado, pasos: pasos };
}

// 5. MERGE SORT: divide la lista a la mitad hasta llegar a 1 elemento y mezcla ya ordenado
function mergeSort(arreglo) {
  let pasos = [];

  function dividirYMezclar(subArreglo, nivel) {
    if (subArreglo.length <= 1) {
      return subArreglo.slice();
    }

    let mitad = Math.floor(subArreglo.length / 2);
    let parteIzq = subArreglo.slice(0, mitad);
    let parteDer = subArreglo.slice(mitad);

    pasos.push({
      arregloTexto: "Izquierda: [" + parteIzq.join(", ") + "] | Derecha: [" + parteDer.join(", ") + "]",
      descripcion:
        "Divide el bloque [" + subArreglo.join(", ") + "] en dos mitades en el nivel " + nivel +
        " para reducir el problema hasta tener partes pequeñas fáciles de ordenar."
    });

    let izquierda = dividirYMezclar(parteIzq, nivel + 1);
    let derecha = dividirYMezclar(parteDer, nivel + 1);

    return mezclar(izquierda, derecha, pasos);
  }

  let ordenado = dividirYMezclar(arreglo, 1);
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

  pasos.push({
    arregloTexto: "[" + resultado.join(", ") + "]",
    descripcion:
      "Combina las sublistas ya ordenadas [" + izquierda.join(", ") + "] y [" + derecha.join(", ") +
      "] comparando sus elementos para formar un bloque mayor ordenado."
  });

  return resultado;
}

// Leer números del input, ejecutar el algoritmo elegido y mostrar el resultado + pasos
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

  let datos = { resultado: [], pasos: [] };
  let nombre = "";
  let ejemploReal = "";

  if (tipo === "bubble") {
    nombre = "Bubble Sort";
    datos = bubbleSort(numeros);
    ejemploReal = "Comparar parejas de personas en una fila por estatura y cambiar de lugar si van mal.";
  } else if (tipo === "selection") {
    nombre = "Selection Sort";
    datos = selectionSort(numeros);
    ejemploReal = "Buscar la carta más baja sobre la mesa y ponerla al comienzo en cada ronda.";
  } else if (tipo === "insertion") {
    nombre = "Insertion Sort";
    datos = insertionSort(numeros);
    ejemploReal = "Acomodar una carta nueva en el lugar exacto dentro de las cartas que ya tienes en la mano.";
  } else if (tipo === "quick") {
    nombre = "Quick Sort";
    datos = quickSort(numeros);
    ejemploReal = "Elegir un precio base y separar productos más baratos a un lado y más caros al otro.";
  } else if (tipo === "merge") {
    nombre = "Merge Sort";
    datos = mergeSort(numeros);
    ejemploReal = "Dividir un montón de hojas entre dos personas, ordenar cada mitad y unirlas al final.";
  }

  let listaPasosHTML = "";
  if (datos.pasos.length === 0) {
    listaPasosHTML = "<li class='text-slate-400'>El arreglo ya estaba ordenado desde el inicio.</li>";
  } else {
    for (let i = 0; i < datos.pasos.length; i++) {
      listaPasosHTML +=
        "<li class='bg-slate-900/90 p-3 rounded-lg border border-slate-800 space-y-1'>" +
          "<div><span class='text-sky-400 font-semibold'>Paso " + (i + 1) + ":</span> " +
          "<span class='font-mono text-cyan-200'>" + datos.pasos[i].arregloTexto + "</span></div>" +
          "<p class='text-slate-300 text-xs sm:text-sm'>" + datos.pasos[i].descripcion + "</p>" +
        "</li>";
    }
  }

  salida.innerHTML =
    "<p><span class='text-sky-300 font-semibold'>Algoritmo:</span> " + nombre + "</p>" +
    "<p><span class='text-sky-300 font-semibold'>Original:</span> [" + numeros.join(", ") + "]</p>" +
    "<p><span class='text-sky-300 font-semibold'>Ordenado:</span> [" + datos.resultado.join(", ") + "]</p>" +
    "<p><span class='text-sky-300 font-semibold'>Ejemplo de la vida real:</span> " + ejemploReal + "</p>" +
    "<div class='pt-3 mt-3 border-t border-slate-800'>" +
      "<p class='text-sky-300 font-semibold mb-2'>Paso a paso (" + datos.pasos.length + " pasos):</p>" +
      "<ol class='space-y-2'>" + listaPasosHTML + "</ol>" +
    "</div>";
}
