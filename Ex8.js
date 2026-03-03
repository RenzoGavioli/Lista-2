const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
rl.question('Escreva um número:', (resposta1) => {
    rl.question('Escreva outro número:', (resposta2) => {
        rl.question('Escreva uma das operações matemáticas: +, -, *, /', (operacao) => {

        let numero1 = Number(resposta1);
        let numero2 = Number(resposta2);
        let resultado;

        if (operacao === "+"){
            console.log('O resultado da soma é: ' + (numero1 + numero2));
        }
        else if (operacao === "-"){
            console.log('O resultado da subtração é: ' + (numero1 - numero2));
        }
        else if (operacao === "*"){
            console.log('O resultado da multiplicação é: ' + (numero1 * numero2));
        }
        else if (operacao === "/"){
            console.log('O resultado da divisão é: ' + (numero1 / numero2));
        }else {
            console.log('Operação inválida');
        }
        rl.close();
    });
  });
});
