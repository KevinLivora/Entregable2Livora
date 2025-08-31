# Entregable 2 - Simulador con DOM y Eventos

## Descripción
Este proyecto corresponde a la **Entrega Nº2** de la materia.  
Se trata de un **gestor de tareas simple** desarrollado con **HTML, CSS y JavaScript**, que integra:
- Manipulación del **DOM**.
- Manejo de **eventos**.
- Uso de **arrays de objetos**.
- Persistencia de datos en **localStorage**.

## Objetivos
- Simular un flujo de trabajo con entrada (formulario), procesamiento (array de tareas) y salida (lista en HTML).  
- Capturar datos del usuario mediante eventos y reflejarlos en la página sin usar `prompt` ni `alert`.  
- Guardar los datos en **localStorage** para que permanezcan disponibles entre sesiones.  
- Mantener el código separado en carpetas: `js/`, `css/` y `index.html`.

## Funcionamiento
1. El usuario completa un formulario con el **título** de la tarea y su **prioridad**.  
2. Al enviar el formulario, la tarea se agrega a la lista y se guarda en `localStorage`.  
3. En la lista, cada tarea tiene:
   - Un **checkbox** para marcarla como completa.
   - Un **botón** para eliminarla.  
4. Se muestran indicadores de:
   - Cantidad total de tareas.
   - Cantidad de tareas completas.
   - Porcentaje de progreso.  

## Cómo ejecutar
1. Descargar el proyecto y descomprimirlo.  
2. Abrir el archivo **index.html** en cualquier navegador.  
3. Probar la interacción agregando, completando y eliminando tareas.  
4. Verificar que los datos se mantienen al recargar la página (gracias a localStorage). 