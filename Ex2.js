const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
rl.question('Escreva um valor em graus Celsius: ', (resposta) => {
    let graus = Number(resposta);
    if (graus <= 15){
        console.log('O clima está frio: ' + ' ' + resposta)
    }
    else if (graus > 30){
        console.log('O clima está quente: ' + ' ' + resposta)
    
    }else {
        console.log('O clima está agradável: ' + ' ' + resposta)
    }
    });
    