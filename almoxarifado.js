// Importando biblioteca para entrada de dados
const readline = require("readline-sync");

// Objeto estoque com alguns produtos
let estoque = {
  arroz: { nome: "Arroz", quantidade: 10, preco: 5.50 },
  feijao: { nome: "Feijão", quantidade: 8, preco: 7.20 },
  macarrao: { nome: "Macarrão", quantidade: 15, preco: 4.00 }
};

// Função que exibe o estoque
function mostrarEstoque() {
  console.log("\n📦 Estoque Atual:");
  for (let chave in estoque) {
    let produto = estoque[chave];
    console.log(
      `${produto.nome} - Quantidade: ${produto.quantidade} - Preço: R$ ${produto.preco.toFixed(2)}`
    );
  }
}

// Função que realiza pedidos
function realizarPedido() {
  mostrarEstoque();

  let nomeProduto = readline.question("\nDigite o nome do produto desejado: ").toLowerCase();
  let quantidade = parseInt(readline.question("Digite a quantidade desejada: "));

  // Verificações
  if (!estoque[nomeProduto]) {
    console.log("❌ Produto não encontrado.");
    return;
  }

  if (quantidade <= 0) {
    console.log("❌ Quantidade inválida.");
    return;
  }

  if (quantidade > estoque[nomeProduto].quantidade) {
    console.log("❌ Quantidade insuficiente em estoque.");
    return;
  }

  // Atualiza o estoque
  estoque[nomeProduto].quantidade -= quantidade;

  // Calcula valor total
  let total = quantidade * estoque[nomeProduto].preco;
  console.log(`✅ Pedido realizado! Valor total: R$ ${total.toFixed(2)}`);
}

// Loop principal do sistema
while (true) {
  realizarPedido();
  let continuar = readline.question("\nDeseja fazer outro pedido? (s/n): ").toLowerCase();
  if (continuar !== "s") {
    console.log("\n👋 Encerrando o sistema. Obrigado!");
    break;
  }
}
