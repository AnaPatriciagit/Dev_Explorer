
async function carregarEventos() {
    try {
        
        const resposta = await fetch('eventos.json');
        const eventos = await resposta.json();
        
        
        const container = document.getElementById('container-eventos');
        
        
        eventos.forEach(evento => {
            
            const cardHTML = `
                <div class="card">
                    <img src="${evento.imagem}" alt="${evento.nome}" class="card-image">
                    <div class="card-badge ${evento.tipo}">${evento.badgeTexto}</div>
                    <h3>${evento.nome}</h3>
                    <p>${evento.descricao}</p>
                    <a href="${evento.link}" target="_blank" class="btn">Saber Mais</a>
                </div>
            `;
            
            
            container.innerHTML += cardHTML;
        });
        
    } catch (erro) {
        console.error("Erro ao carregar os eventos:", erro);
    }
}


carregarEventos();