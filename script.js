// criação de um array contendo os produtos (img, descricao, preço)
const produtos = [
    { //PlayStation 5
        id: 'ps5',
        imagem: 'https://images.kabum.com.br/produtos/fotos/527400/console-playstation-5-sony-slim-branco-2-jogos-1000038899_1710512868_gg.jpg',
        descricao: 'Console PlayStation 5 Slim Sony, SSD 1TB, Com Controle sem fio Dualsense, Branco + 2 jogos-...',
        preco: 'R$ 3.905,07'
    },

    { // Notebook Lenovo LOQ
        id: 'notebook-lenovo',
        imagem: 'https://static.kadri.com.br/produto/107093-MAIN.png',
        descricao: 'Notebook Lenovo LOQ-E Core i5-12450HX, RTX 3050, 16GB, 512GB SSD, 15.6 FHD, IPS, 144Hz, Win 11...',
        preco: 'R$ 4.549,00'
    },

    { // Monitor LG
        id: 'monitor-lg',
        imagem: 'https://images9.kabum.com.br/produtos/fotos/614879/monitor-gamer-lg-ultragear-24-full-hd-ips-180hz-1ms-displayport-e-hdmi-nvidia-g-sync-amd-freesync-hdr10-srgb-99-24gs60f-b_1722881105_m.jpg',
        descricao: 'Monitor Gamer LG UltraGear 24 FHD, IPS, 180Hz, 11ms GTC, HDR10, DisplayPort e HDMI, AMD FreeSync...',
        preco: 'R$ 949,99'
    },

    { // SSD Kingston
        id: 'ssd-kingston',
        imagem: 'https://images2.kabum.com.br/produtos/fotos/621162/ssd-pcie-kingston-nv3-1-tb-m-2-2280-nvme-leitura-6000-mb-s-e-gravacao-4000-mb-s-snv3s-1000g_1726082185_m.jpg',
        descricao: 'SSD Kingston NV3, 1TB, M.2 2280, PCIe 4.0 x4, NVMe, Leitura: 6000 MB/s, Gravação: 4000 MB/s, Azul...',
        preco: 'R$ 414,99'
    }
]

//criação dos elementos HTML de forma dinâmica

let container = document.getElementById('produtos-container')

produtos.forEach(produto => {
    let div = document.createElement('div')
    div.className = 'col-md-3'
    div.innerHTML = `
        <a class="a-produtos" style="cursor: default;">
            <img src="${produto.imagem}" class="img-fluid img-produtos">
            <h4 class="descricao-produtos">${produto.descricao}</h4>
            <h3><span style="color: orange; font-weight: bold;">${produto.preco}</span></h3>
            <button class="btn btn-addCart" onclick="adicionarCarrinho('${produto.id}', '${produto.imagem}', '${produto.descricao}', '${produto.preco}')">Adicionar ao carrinho</button>
        </a>
    `
    container.appendChild(div)
}); 

// Lógica que faz o produto ir para o carrinho 
function adicionarCarrinho(idProduto, imagem, descricao, preco) {

    // pega o carrinho atual do localStorage ou cria um array vazio se não existir 
    let carrinho = JSON.parse(localStorage.getItem('carrinho')) || []

    // converte o preço de string para número
    const precoNumerico = parseFloat(preco.replace('R$', '').replace('.', '').replace(',', '.'))

    // verifica se o produto já está no carrinho
    const produtoExistente = carrinho.find(p => p.id === idProduto)

    if (produtoExistente) {
        produtoExistente.quantidade++
    } else {
        carrinho.push({
            id: idProduto,
            imagem: imagem,
            descricao: descricao,
            preco: preco,
            quantidade: 1
        })
    }

    // salva o carrinho atualizado de volta no localStorage
    localStorage.setItem('carrinho', JSON.stringify(carrinho))

    // avisa o usuário que o produto foi adicionado ao carrinho 
    //alert('Produto adicionado ao carrinho!')

    document.getElementById('titulo-toast').innerHTML = 'Produto Adiciondo ao carrinho!'
    document.getElementById('conteudo-toast').innerHTML = 'O seu produto foi adicionado ao carrinho com sucesso! clique em meu carrinho para conferir.'

    $('#meuToast').toast({delay: 2800}).toast('show')


}

function limparCarrinho() {
    document.getElementById('lista-produtos-carrinho').value = ''
}

// ----------------------------------------------------------------------------------------------------------------

// tempo de duração da promo
let tempoRestante = 10 * 60;

// capturando os elementos (timer e banner)
let timerElement = document.getElementById('timer');
let banner = document.getElementById('promocao');

// Função que dará ao contador a sua funcionalidade
function atualizarTimer() {

    //criando variaveis que contém os minutos e segundos do timer
    const minutos = Math.floor(tempoRestante / 60);
    const segundos = tempoRestante % 60;


    //formatação para dois digitos
    timerElement.textContent = `${String(minutos).padStart(2, '0')}:${String(segundos).padStart(2, '0')}`;

    if (tempoRestante <= 0) {
        clearInterval(timerInterval);
        banner.style.display = 'none'; //esconde o banner após acabar o tempo
    }

    tempoRestante--;

}

const timerInterval = setInterval(atualizarTimer, 1000);
atualizarTimer(); //inicializa imediatamente