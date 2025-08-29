function somarDoisNumeros(valor1, valor2) {
    const resultado = valor1 + valor2;
    return resultado;   
}

function calcularMediaDeDoisNumeros(valor1, valor2) {
    //soma todos os valores
    const resultadoSomaDeDoisValores = somarDoisNumeros(valor1, valor2);

    //Divide pela quantidade de números passados
    const resultadoDaMediaDeDoisValores = resultadoSomaDeDoisValores / 2;

    //Retorno o resultado
    return resultadoDaMediaDeDoisValores;
}

module.exports = {
    somarDoisNumeros
}