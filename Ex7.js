const readline = require('readline');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
rl.question('Escreva um número: ', (resposta1) => {
    rl.question('Escreva outro número: ', (resposta2) => {
        let numero1 = Number(resposta1);
        let numero2 = Number(resposta2);

        if (numero1 > numero2){
            console.log(' O 1° número é maior que o 2°');
        }else if (numero1 < numero2){
            console.log(' O 2° número é maior que o 1°');
        }else {
            console.log('Os números são iguais');
        }
    });
});