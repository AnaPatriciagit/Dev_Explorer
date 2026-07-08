
async function carregarComunidades() {
    try {
        const resposta = await fetch('comunidades.json');
        const comunidades = await resposta.json();
        const container = document.getElementById('container-comunidades');
        
        let resultadoHTML = '';
        
        comunidades.forEach(comunidade => {
            resultadoHTML += `
                <div class="card">
                    <div class="card-badge ${comunidade.badgeClasse}">${comunidade.badgeTexto}</div>
                    <div class="card-emoji" style="font-size: 2.5rem; margin-top: 15px; margin-bottom: 5px;">
                        ${comunidade.emoji}
                    </div>
                    <h3>${comunidade.nome}</h3>
                    <p style="font-size: 0.85rem; color: #888; margin-bottom: 10px;">
                        Plataforma: <strong>${comunidade.plataforma}</strong>
                    </p>
                    <p>${comunidade.descricao}</p>
                    <a href="${comunidade.link}" target="_blank" class="btn">Entrar na Comunidade</a>
                </div>
            `;
        });
        
        container.innerHTML = resultadoHTML;
        
    } catch (erro) {
        console.error("Erro ao carregar as comunidades:", erro);
    }
}

carregarComunidades();