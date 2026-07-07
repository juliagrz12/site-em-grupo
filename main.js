// ===========================
// BANCO DE DADOS
// ===========================

let produtos = JSON.parse(localStorage.getItem("produtos")) || [];


// ===========================
// ELEMENTOS
// ===========================

const nomeProduto = document.getElementById("nomeProduto");
const quantidadeProduto = document.getElementById("quantidadeProduto");
const btnAdicionar = document.getElementById("btnAdicionar");
const listaProdutos = document.getElementById("listaProdutos");
const pesquisa = document.getElementById("pesquisa");


// ===========================
// ADICIONAR PRODUTO
// ===========================

btnAdicionar.addEventListener("click", function(){

    let nome = nomeProduto.value.trim();
    let quantidade = Number(quantidadeProduto.value);


    if(nome === "" || quantidade <= 0){

        alert("Preencha o nome e uma quantidade válida.");

        return;
    }


    let produtoExistente = produtos.find(
        produto => produto.nome.toLowerCase() === nome.toLowerCase()
    );


    if(produtoExistente){

        produtoExistente.quantidade += quantidade;

    }else{

        produtos.push({

            id: Date.now(),

            nome:nome,

            quantidade:quantidade

        });

    }


    salvarDados();

    mostrarProdutos();


    nomeProduto.value="";
    quantidadeProduto.value="";

});


// ===========================
// MOSTRAR PRODUTOS
// ===========================

function mostrarProdutos(filtro=""){


    listaProdutos.innerHTML="";


    let produtosFiltrados = produtos.filter(produto =>

        produto.nome.toLowerCase()
        .includes(filtro.toLowerCase())

    );


    produtosFiltrados.forEach(produto => {


        let linha = document.createElement("tr");


        let status;


        if(produto.quantidade === 0){

            status =
            `<span class="status-vazio">
            Sem estoque
            </span>`;

        }

        else if(produto.quantidade <=5){

            status =
            `<span class="status-baixo">
            Estoque baixo
            </span>`;

        }

        else{

            status =
            `<span class="status-ok">
            Disponível
            </span>`;

        }



        linha.innerHTML = `

        <td>${produto.nome}</td>

        <td>${produto.quantidade}</td>

        <td>${status}</td>

        <td class="acoes">


        <button class="aumentar"
        onclick="alterarEstoque(${produto.id},1)">
        +
        </button>


        <button class="diminuir"
        onclick="alterarEstoque(${produto.id},-1)">
        -
        </button>


        <button class="excluir"
        onclick="removerProduto(${produto.id})">
        🗑
        </button>


        </td>

        `;


        listaProdutos.appendChild(linha);


    });


    atualizarRelatorio();

}


// ===========================
// ALTERAR ESTOQUE
// ===========================

function alterarEstoque(id, valor){


    let produto = produtos.find(
        produto => produto.id === id
    );


    if(produto){


        produto.quantidade += valor;


        if(produto.quantidade < 0){

            produto.quantidade = 0;

        }


        salvarDados();

        mostrarProdutos();

    }


}



// ===========================
// EXCLUIR PRODUTO
// ===========================

function removerProduto(id){


    produtos = produtos.filter(

        produto => produto.id !== id

    );


    salvarDados();

    mostrarProdutos();


}



// ===========================
// PESQUISA
// ===========================

pesquisa.addEventListener("input",function(){


    mostrarProdutos(
        pesquisa.value
    );


});



// ===========================
// RELATÓRIOS
// ===========================

function atualizarRelatorio(){


    let totalProdutos = produtos.length;


    let totalEstoque = produtos.reduce(

        (total,produto)=>
        total + produto.quantidade,

        0

    );


    let estoqueBaixo = produtos.filter(

        produto =>
        produto.quantidade <=5

    ).length;



    document.getElementById("totalProdutos")
    .textContent = totalProdutos;



    document.getElementById("totalEstoque")
    .textContent = totalEstoque;



    document.getElementById("estoqueBaixo")
    .textContent = estoqueBaixo;


}



// ===========================
// SALVAR NO NAVEGADOR
// ===========================

function salvarDados(){


    localStorage.setItem(

        "produtos",

        JSON.stringify(produtos)

    );


}



// ===========================
// INICIAR SISTEMA
// ===========================

mostrarProdutos();