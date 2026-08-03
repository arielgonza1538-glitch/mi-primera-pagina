let nombre="jorge";
let edad=40;
console.log("hola, "+ nombre + " tienes " + edad + " años  ");
if(edad>=18){
    console.log("sos mayor de edad");
} else{
    console.log("eres menor de edad");
}

function saludar(nombrePersona,  edadPersona){
    console.log("hola, " + nombrePersona + " tiene " + edadPersona + " años" );
}

saludar("jorge", 40);
saludar("ana", 25);

let lenguajes=["HTML" , "CSS" , "JAVASCRIPT"];
console.log(lenguajes[0]);
console.log(lenguajes[1]);
console.log(lenguajes[2]);

let persona={
    nombre:"jorge",
    edad:40,
    profesion:"estudiante de programacion"
};

console.log(persona.nombre);
console.log(persona.edad);

let elemento = document.getElementById("mensaje");
elemento.textContent = "el texto cambio con javascrpt";

let button = document.getElementById("button");

button.addEventListener("click", function(){
    console.log("¡me clickeaste!");
})