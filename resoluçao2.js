function atividade1(){
 let A1 = Number(prompt("Digite o valor de A"));
    let B1 = Number(prompt("Digite o valor de B"));
    let C1 = Number(prompt("Digite o valor de C"));
    if (A1 + B1 < C1) {
      alert("A + B é menor que C");
    } else {
      alert("A + B não é menor que C");
    }
  }
  function atividade2(){
    let num2 = Number(prompt("Digite um número"));
    if (num2 % 2 === 0) {
      alert("O número é par");
    } else {
      alert("O número é ímpar");
    }
  }
function atividade3(){
  let A3 = Number(prompt("Digite o valor de A"));
    let B3 = Number(prompt("Digite o valor de B"));
    let C3;
    if (A3 === B3) {
      C3 = A3 + B3;
    } else {
      C3 = A3 * B3;
    }
    alert("Resultado: " + C3);
}
function atividade4(){
  let num4 = Number(prompt("Digite um número"));
    let resultado4;
    if (num4 > 0) {
      resultado4 = num4 * 2;
    } else {
      resultado4 = num4 * 3;
    }
    alert("Resultado: " + resultado4)
} 
function atividade5(){
   let num5 = Number(prompt("Digite um número"));
    let resultado5;
    if (num5 % 2 === 0) {
      resultado5 = num5 + 5;
    } else {
      resultado5 = num5 + 8;
    }
    alert("Resultado: " + resultado5);
  
}
function atividade6(){
let altura6 = Number(prompt("Digite sua altura em metros (ex: 1.75)"));
    let sexo6 = prompt("Digite seu sexo (M para masculino, F para feminino)").toUpperCase();
    let pesoIdeal;
    if (sexo6 === "M") {
      pesoIdeal = (72.7 * altura6) - 58;
    } else {
      pesoIdeal = (62.1 * altura6) - 44.7;
    }
    alert("Peso ideal: " + pesoIdeal.toFixed(2) + " kg");

}
function atividade7(){
let peso7 = Number(prompt("Digite seu peso em kg"));
    let altura7 = Number(prompt("Digite sua altura em metros (ex: 1.75)"));
    let imc = peso7 / (altura7 * altura7);
    let condicao;
    if (imc < 18.5) {
      condicao = "Abaixo do peso";
    } else if (imc >= 18.5 && imc < 25) {
      condicao = "Peso normal";
    } else if (imc >= 25 && imc < 30) {
      condicao = "Acima do peso";
    } else {
      condicao = "Obeso";
    }
    alert("IMC: " + imc.toFixed(2) + "\nCondição: " + condicao);

}