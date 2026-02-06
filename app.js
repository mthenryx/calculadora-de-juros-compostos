const readline = require("readline")

const entradaDeDados = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

entradaDeDados.question("Digite o nome do Cliente: ", function (nome) {
    let nomeDoCliente = nome

    entradaDeDados.question("Digite qual é o produto a ser comprado: ", function (produto) {
        let produtoDoCliente = produto

        entradaDeDados.question("Digite o valor da compra: ", function (valorProduto) {
            let valorDaCompra = valorProduto
            valorDaCompra = Number(valorDaCompra)

            entradaDeDados.question("Digite qual o valor da taxa de juros: ", function (juros) {
                let taxaJuros = juros

                entradaDeDados.question("Digite o tempo de pagamento: ", function (tempoDePagamento) {
                    let tempo = tempoDePagamento

                    entradaDeDados.question("Digite se esse tempo de pagamento é em meses ou anos: ", function (medidaDeTempo) {
                        let mesOuAno = medidaDeTempo

                        entradaDeDados.question("Digite o nome da empresa:  ", function (nomeEmpresa) {
                            let empresa = nomeEmpresa

                            if (nomeDoCliente == "" || produtoDoCliente == "" || taxaJuros == "" || tempo == "" || mesOuAno == "" || empresa == "") {
                                console.log("ERRO: Existem campos obrigatorios que não foram preenchidos !!!")
                            } else if (isNaN(taxaJuros) || isNaN(tempo) || isNaN(valorDaCompra)) {
                                console.log("ERRO: Somente numeros são permitidos nas entradas da taxa de juros, tempo de pagamento e valor do Produto !!!")
                            } else if (!isNaN(nomeDoCliente) || !isNaN(produtoDoCliente) || !isNaN(empresa)) {
                                console.log("ERRO: Somente letras são permitidas no Nome do cliente, produto e empresa!!!")
                            } else if (
                                mesOuAno != "mes" && mesOuAno != "meses" &&
                                mesOuAno != "mês" && mesOuAno != "MES" &&
                                mesOuAno != "MÊS" && mesOuAno != "MESES" &&
                                mesOuAno != "ano" && mesOuAno != "anos" &&
                                mesOuAno != "Anos" && mesOuAno != "ANO" &&
                                mesOuAno != "ANOS") {
                                console.log("ERRO: Somente as palavras mes e anos são permitidas no campo de qual medida de tempo !!!")
                            } else if (valorDaCompra < 0.1 || taxaJuros < 0.1 || tempo < 1) {
                                console.log("ERRO: Valor digitado é incompativel !!!")
                            } else {
                                let ajusteJuros
                                let montante
                                let novoTempo

                                if (
                                    mesOuAno == "ano" || mesOuAno == "anos" ||
                                    mesOuAno == "Anos" || mesOuAno == "ANO" ||
                                    mesOuAno == "ANOS") {
                                    novoTempo = tempo * 12
                                } else {
                                    novoTempo = tempo
                                }

                                ajusteJuros = taxaJuros / 100
                                montante = (Number(valorDaCompra) * (1 + Number(ajusteJuros)) ** Number(novoTempo))

                                let precoParcelado = (Number(montante) / Number(novoTempo))
                                let valorAMais = (Number(montante) - Number(valorDaCompra))

                                console.log(`\n************************[${nomeEmpresa}]************************`)
                                console.log(`Muito obrigado por realizar a sua compra conosco Sr(a) ${nomeDoCliente}.`)
                                console.log(`A compra do produto: ${produtoDoCliente}, tem um valor de: R$${valorDaCompra}!`)
                                console.log(`A sua compra será parcelada em ${novoTempo} vezes e o Sr(a) pagará: R$${precoParcelado.toFixed(2)}!`)
                                console.log(`O acréscimo realizado ao valor de: R$${valorDaCompra.toFixed(2)} será de R$${valorAMais.toFixed(2)}!\n`)
                                console.log(`Muito obrigado por escolher a ${nomeEmpresa}.`)
                                console.log(`***************************************************************`)
                            }
                        })
                    })
                })
            })
        })
    })
})
