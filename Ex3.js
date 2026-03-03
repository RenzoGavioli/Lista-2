const readline = require('readline');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
rl.question('Escreva um número referente a um dia da semana: ', (resposta) => {
    let dia = Number(resposta);
    if (dia === 1){
        console.log('Domingo');
    }
    else if (dia === 2){
        console.log('Segunda-feira');
    }
    else if (dia === 3){
        console.log('Terça-feira');
    }
    else if (dia === 4){
        console.log('Quarta-feira');
    }
    else if (dia === 5){ 
        console.log('Quinta-feira');
    }
    else if (dia === 6){
        console.log('Sexta-feira');
    }
    else if (dia === 7){
        console.log('Sábado');
    }
    else {
        console.log('Número inválido. Por favor, digite um número entre 1 e 7.');
    }
    });