const API_URL = '/produtos';

// Listar produtos
async function carregarProdutos() {
    const res = await fetch(API_URL);
    const produtos = await res.json();
    const lista = document.getElementById('listaProdutos');
    lista.innerHTML = produtos.map(p => `
        <li>
            ${p.nome} - R$ ${p.preco} 
            <button onclick="deletar(${p.id})">Excluir</button>
        </li>
    `).join('');
}

// Cadastrar produto
document.getElementById('formProduto').addEventListener('submit', async (e) => {
    e.preventDefault();
    const nome = document.getElementById('nome').value;
    const preco = document.getElementById('preco').value;

    await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, preco })
    });
    
    carregarProdutos();
});

async function deletar(id) {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    carregarProdutos();
}

carregarProdutos();
