import {EventEmitter} from 'events';

//crear una istalacion de EventEmitter
const emisor = new EventEmitter;

//Definir un evento personalizado
emisor.on('saludo',(nombre) => {
    console.log(`¡HOLA! ${nombre}`);
});

//emitir el evetnto 'saludo'
emisor.emit('saludo','mundo');