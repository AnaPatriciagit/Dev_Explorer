
async function carregarVagas() {
    try {
        const resposta = await fetch('vagas.json');
        const vagas = await resposta.json();
        const container = document.getElementById('container-vagas');
        
        let resultadoHTML = '';
        
        vagas.forEach(vaga => {
            
            let classeBadge = 'dev';
            if (vaga.modelo.toLowerCase().includes('remoto')) classeBadge = 'logic';
            if (vaga.modelo.toLowerCase().includes('volunt') || vaga.modelo.toLowerCase().includes('freela')) classeBadge = 'cyber';
            if (vaga.modelo.toLowerCase().includes('global') || vaga.modelo.toLowerCase().includes('internac')) classeBadge = 'cloud';
            if (vaga.modelo.toLowerCase().includes('comunid') || vaga.modelo.toLowerCase().includes('netw')) classeBadge = 'ia';

            resultadoHTML += `
                <div class="card">
                    <div class="card-badge ${classeBadge}">${vaga.modelo}</div>
                    <h3>${vaga.cargo}</h3>
                    <p><strong>${vaga.empresa}</strong></p>
                    <p style="font-size: 0.9rem; margin-bottom: 15px; color: #666;">
                        Foco: ${vaga.tecnologias.join(', ')}
                    </p>
                    <a href="${vaga.link_vaga}" target="_blank" class="btn">Saber Mais</a>
                </div>
            `;
        });
        
        container.innerHTML = resultadoHTML;
        
    } catch (erro) {
        console.error("Erro ao carregar as vagas:", erro);
    }
}

carregarVagas();