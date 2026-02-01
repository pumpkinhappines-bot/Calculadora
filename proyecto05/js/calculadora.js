console.log("Js conectado");

console.log("boton presionado", op);

function Operacion(op){
    let num1=document.getElementById("numero1").value
    let num2=document.getElementById("numero2").value
    let num3=document.getElementById("numero3").value
    let num4=document.getElementById("numero4").value

    let numero1=parseFloat (num1)
    let numero2=parseFloat (num2)
    let numero3=parseFloat (num3)
    let numero4=parseFloat (num4)

    let resultado;

    if (op === "suma") {
    resultado = numero1 + numero2 + numero3 + numero4;
  } else if (op === "resta") {
    resultado = numero1 - numero2 - numero3 - numero4;
  } else if (op === "division") {
    resultado = numero1 / numero2 / numero3 / numero4;
  } else if (op === "multi") {
    resultado = numero1 * numero2 * numero3 * numero4;
  }

  alert("Tu resultado es " + resultado);
}