
async function carregarTrilhas() {
    try {
        const resposta = await fetch('trilhas.json');
        const trilhas = await resposta.json();
        const container = document.getElementById('container-trilhas');
        
        let resultadoHTML = '';
        
        trilhas.forEach(trilha => {
            resultadoHTML += `
                <div class="card">
                    <div class="card-badge ${trilha.badgeClasse}">${trilha.badgeTexto}</div>
                    <h3>${trilha.nome}</h3>
                    <p>${trilha.descricao}</p>
                    <a href="${trilha.link}" target="_blank" class="btn">Saber Mais</a>
                </div>
            `;
        });
        
        container.innerHTML = resultadoHTML;
        
    } catch (erro) {
        console.error("Erro ao carregar as trilhas:", erro);
    }
}

carregarTrilhas();