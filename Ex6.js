const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
rl.question('Escreva um número', (resposta) => {
    let numero = Number(resposta);
    if (numero < 0){
        console.log('Seu número é negativo');
    }else if (numero > 0){
        console.log('Seu número é positivo');

    }else {
        console.log('Seu número é zero');
        
    }
    });