// --- LÓGICA DO MENU HAMBÚRGUER ---
const menu = document.querySelector('.menu');
const navMenu = document.querySelector('.nav-menu');

menu.addEventListener('click', () => {
    menu.classList.toggle('ativo');
    navMenu.classList.toggle('ativo');
    if (navMenu.classList.contains('ativo')) {
        document.body.classList.add('no-scroll');
    } else {
        document.body.classList.remove('no-scroll');
    }
});

// --- DADOS DOS PONTOS SUSTENTÁVEIS EM RECIFE ---
const locais = [
    { nome: 'Horta Comunitária do Poço', tipo: 'horta', lat: -8.0315, lng: -34.8850 },
    { nome: 'Ponto de Reciclagem Boa Vista', tipo: 'reciclagem', lat: -8.0583, lng: -34.8809 },
    { nome: 'Projeto Sustentável do Recife Antigo', tipo: 'projeto', lat: -8.0610, lng: -34.8700 },
    { nome: 'Horta da Ilha do Retiro', tipo: 'horta', lat: -8.0574, lng: -34.9022 },
    { nome: 'Ponto de Reciclagem de Casa Amarela', tipo: 'reciclagem', lat: -8.0268, lng: -34.9080 }
];

// Declaração global das variáveis
let map;
let markers = [];
let routeControl;

// --- FUNÇÃO PARA ADICIONAR MARCADORES NO MAPA ---
function adicionarMarcadores(filtro = null) {
    // Primeiro, remove todos os marcadores existentes
    if (map) { // Verifica se o mapa existe antes de remover os marcadores
        markers.forEach(marker => map.removeLayer(marker));
    }
    markers = [];

    // Filtra os locais com base no tipo
    const locaisFiltrados = filtro ? locais.filter(local => local.tipo === filtro) : locais;

    // Adiciona os novos marcadores
    locaisFiltrados.forEach(local => {
        const marker = L.marker([local.lat, local.lng]).addTo(map);
        markers.push(marker);
        
        // Define o texto do popup (balão de informação)
        const popupContent = `
            <b>${local.nome}</b><br>
            Tipo: ${local.tipo}<br>
            <button class="btn btn-primary btn-sm mt-2" onclick="traçarRota(${local.lat}, ${local.lng})">Traçar Rota</button>
        `;
        marker.bindPopup(popupContent);
    });
}
// --- FUNÇÃO PARA TRAÇAR A ROTA ---
function traçarRota(destinoLat, destinoLng) {
    // Tenta obter a localização atual do usuário
    if ('geolocation' in navigator) {
        navigator.geolocation.getCurrentPosition(position => {
            const origem = [position.coords.latitude, position.coords.longitude];
            const destino = [destinoLat, destinoLng];

            // Remove o controle de rota anterior, se existir
            if (routeControl) {
                map.removeControl(routeControl);
            }

            // Cria e adiciona o novo controle de rota
            routeControl = L.Routing.control({
                waypoints: [
                    L.latLng(origem[0], origem[1]),
                    L.latLng(destino[0], destino[1])
                ],
                routeWhileDragging: true,
                geocoder: L.Control.Geocoder.nominatim(),
                lineOptions: {
                    styles: [{color: '#6fa1ec', weight: 6, opacity: 0.7}]
                },
                show: false // Esta linha esconde o painel
            }).addTo(map);

        }, () => {
            alert('Não foi possível obter sua localização. A rota não pode ser traçada.');
        });
    } else {
        alert('Seu navegador não suporta geolocalização. Não é possível traçar a rota.');
    }
}


// --- FUNÇÃO DO BOTÃO DE FILTRO (AGORA MAIS GENÉRICA) ---
function filtrar(tipo) {
    adicionarMarcadores(tipo);
}


// --- INICIALIZAÇÃO DO MAPA ---
document.addEventListener('DOMContentLoaded', function() {
    // Agora a variável map é global e pode ser acessada por outras funções
    map = L.map('mapa-container').setView([-8.05, -34.89], 13);
    
    // Adiciona a camada de mapa do OpenStreetMap
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    // Adiciona todos os marcadores na inicialização
    adicionarMarcadores();
});

//----------CARDS----------//4
// Este código deve ser adicionado ao seu arquivo script.js

document.addEventListener('DOMContentLoaded', function() {
    const botaoCasa = document.getElementById('mostrar-casa');
    const botaoTrabalho = document.getElementById('mostrar-trabalho');
    const todosOsCards = document.querySelectorAll('.card-item');

    function filtrarCards(categoria) {
        // Remove a classe 'visivel' de todos os cartões
        todosOsCards.forEach(card => {
            card.classList.remove('visivel');
        });

        // Adiciona a classe 'visivel' aos cartões da categoria selecionada
        const cardsSelecionados = document.querySelectorAll(`.card-${categoria}`);
        cardsSelecionados.forEach(card => {
            card.classList.add('visivel');
        });
    }

    // Adiciona os eventos de clique aos botões
    botaoCasa.addEventListener('click', () => {
        filtrarCards('casa');
    });

    botaoTrabalho.addEventListener('click', () => {
        filtrarCards('trabalho');
    });

    // Mostra os cartões de casa por padrão ao carregar a página
    filtrarCards('casa');
});