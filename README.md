DEVTASK TRACKER



Este proyecto es una aplicación web para la gestión de tareas de programacion desarrollada con MongoDB, Node.js, Express y JS.
El backend expone una API REST y el frontend usa dicha API mediante peticiones fetch.

REQUISITOS PREVIOS

Antes de ejecutar el proyecto es necesario tener instalado:

Node.js (incluye npm)



CREACION DE LA BASE DE DATOS

El primer paso del proyecto fue la creación de la base de datos en MongoDB Atlas.

Se hizo:

Creación de un cluster en MongoDB Atlas.

Creacion de un usuario de base de datos.

Obtencion de la URI de conexión.




CONFIGURACION DEL PROYECTO

El proyecto está dividido en dos partes:

backend: servidor Node.js y API REST

frontend: La interfaz web

Antes de ejecutar el proyecto es necesario configurar el backend.

Dentro de la carpeta backend debe existir un archivo llamado .env con el siguiente contenido:

MONGO_URI= (la URI de tu BD)

PORT=3000

INSTALACION DE DEPENDENCIAS

Desde la carpeta raiz del proyecto, acceder al backend:

cd backend

Instalar las dependencias necesarias ejecutando:

npm install




ARRANQUE DEL SERVIDOR

Una vez instaladas las dependencias arrancar el servidor con el siguiente comando:

npm run dev

Si todo funciona correctamente la consola mostrará mensajes de que se ha conetcaod a mongo y el server esta funcionando





ACCESO A LA APLICACION

Con el servidor en funcionamiento, abrir un navegador web y acceder a la dirección:

http://localhost:3000

Desde esta URL se carga el frontend y se puede interactuar con la aplicación sin problemas





PRUEBA DE FUNCIONAMIENTO

Desde la interfaz web se pueden realizar las siguientes acciones:

Crear una nueva tarea

Seleccionar el estado inicial (pendiente o completada)

Ver todas las tareas almacenadas

Cambiar el estado de una tarea existente

Eliminar una tarea (se guarda automáticamente en el backlog)

Todos los cambios se reflejan tanto en la interfaz como en la base de datos sin recargar la página





DETENER EL SERVIDOR

Para detener el servidor, pulsar:

CTRL + C

en la consola o simplemente cierra el IDE donde este funcionando el proyecto