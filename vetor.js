// Vetor de vendas
let vendas = [];
let id = 1;

// Atualizar tabela
function atualizarTabela() {
    const tabela = document.getElementById('tabela');
    tabela.innerHTML = '';

    if (vendas.length === 0) {
        tabela.innerHTML = '<tr><td colspan="7">Nenhuma venda cadastrada</td></tr>';
        return;
    }

    for (let i = 0; i < vendas.length; i++) {
        let venda = vendas[i];

        tabela.innerHTML += `
            <tr>
                <td>${venda.id}</td>
                <td>${venda.vendedor}</td>
                <td>R$ ${venda.valor.toFixed(2)}</td>
                <td>R$ ${venda.desconto.toFixed(2)}</td>
                <td>R$ ${venda.valorFinal.toFixed(2)}</td>
                <td>${venda.data}</td>
                <td>
                    <button class="btn-remover-item" onclick="removerItem(${i})">
                        Remover
                    </button>
                </td>
            </tr>
        `;
    }

    console.log("Vendas:", vendas);
}

// Cadastrar venda (push)
function cadastrarVenda() {
    const vendedorInput = document.getElementById('vendedor');
    const valorInput = document.getElementById('valor');

    const vendedor = vendedorInput.value.trim();
    const valor = parseFloat(valorInput.value);

    // Validação
    if (vendedor === '' || isNaN(valor)) {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    const desconto = valor * 0.10;
    const valorFinal = valor - desconto;
    const data = new Date().toLocaleString();

    const venda = {
        id: id++,
        vendedor,
        valor,
        desconto,
        valorFinal,
        data
    };

    vendas.push(venda);

    atualizarTabela();

    // Limpar campos
    vendedorInput.value = '';
    valorInput.value = '';
    vendedorInput.focus();
}

// Remover item específico
function removerItem(index) {
    if (index >= 0 && index < vendas.length) {
        vendas.splice(index, 1);
        atualizarTabela();
    } else {
        alert("Erro ao remover item!");
    }
}

// Inicializar tabela
atualizarTabela();