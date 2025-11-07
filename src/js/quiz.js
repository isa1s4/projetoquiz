alert("Você conhece MoDaoZuShi? Responda o quiz e descubra!");


const perguntas= [
 {
    pergunta:" O Lan Zhan esperou por 16 anos pelo Wei Wuxian?\n Opcao A) sim\n Opcao B) não\n Opcao C) só por alguns meses e depois o esqueceu\n",
    resposta:"A"
 },
 {
    pergunta:"o Jiang Cheng perdoou o Wei Wuxian?\n Opcao A) não\n Opcao B) sim, mas a magoa do passado e o orgulho não o permotiu se reaproximar\n Opcao C) não tenho certeza\n",
    resposta:"B"
 },
 {
    pergunta:"MoDaoZuShi é um BL?\n Opcao A) não, porque eles não tem nenhuma cena de romance explicita\n Opcao B) não sei\n Opcao C) obvio, porque o amor não é só sobre toques é sobre respeito, cuidado e lealdade.\n",
    resposta:"C"
 },

];

//declarando a variavel de acertos que recebe 0
let acertos = 0;

// criar um laço de repetição para verificar as perguntas

for(let i=0; i<perguntas.length;i++){
    const respostaUsuario=prompt(perguntas[i].pergunta);

    //verifica se o que o usuario digitou for minusculo e se não for converte para ser
    if(respostaUsuario.toLowerCase() === perguntas[i].resposta.toLocaleLowerCase()){
        acertos++;
    }
}
document.getElementById("msg").innerHTML=(`Você aceretou ${acertos} de ${perguntas.length} perguntas`)


