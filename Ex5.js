const readline = require('readline');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
rl.question('Escreva quantos anos você tem: ', (resposta) => {

let idade = Number(resposta);

if (idade < 18){
    console.log('Você é menor de idade');
}
else {
    console.log('Você é maior de idade');
}
});
