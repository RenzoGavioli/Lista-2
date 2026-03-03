const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
rl.question('Escreva um número referenate a um dia da semana:', (resposta) => {
    let dia = Number(resposta);
    if (dia === 1 || dia === 7){
        console.log('Fim de semana');
    }
    else {
        console.log('Dia útil');
    }
});