const tabs = {
    aimbot: {
        title: "AIMBOT SETTINGS",
        options: [
            { name: "Aimbot Auto", id: "c1" },
            { name: "Ajustar Precisão", id: "c2" },
            { name: "No Recoil", id: "c3" }
        ]
    },
    otimizacao: {
        title: "PERFORMANCE",
        options: [
            { name: "Ativar 120 FPS", id: "c4" },
            { name: "Limpar Cache Game", id: "c5" },
            { name: "Otimizar RAM", id: "c6" }
        ]
    },
    visual: {
        title: "VISUAL (ESP)",
        options: [
            { name: "ESP Name", id: "c7" },
            { name: "ESP Box 2D", id: "c8" },
            { name: "ESP Line", id: "c9" }
        ]
    },
    seguranca: {
        title: "ANTIBAN SYSTEM",
        options: [
            { name: "Bypass Ativo", id: "c10" },
            { name: "Anti-Report", id: "c11" }
        ]
    },
    injecao: {
        title: "INJECTOR",
        custom: '<button class="btn-injetar" onclick="alert(\'Injetando no Jogo...\')">⚡ INICIAR INJEÇÃO</button><p style="font-size:10px; color:#555; margin-top:15px;">Status: Proteção Ativa</p>'
    }
};

function showTab(tabId) {
    const tab = tabs[tabId];
    let html = `<h2>${tab.title}</h2>`;
    
    if(tab.options) {
        tab.options.forEach(opt => {
            html += `
                <div class="option">
                    <span>${opt.name}</span>
                    <label class="switch">
                        <input type="checkbox" onchange="toggleConsole('${opt.id}')">
                        <span class="slider"></span>
                    </label>
                </div>
                <div id="${opt.id}" class="console">> LOADING_MODULE...<br>> BYPASS_CHECK_OK...<br>> MOD_ENABLED!</div>
            `;
        });
    } else {
        html += tab.custom;
    }

    document.getElementById('tab-content').innerHTML = html;
    
    // Resetar cores dos ícones
    document.querySelectorAll('.tab-icon').forEach(i => i.classList.remove('active'));
    // Adicionar cor ao ícone clicado
    const iconMap = { aimbot: 'btn-aim', otimizacao: 'btn-otm', visual: 'btn-vis', seguranca: 'btn-seg', injecao: 'btn-inj' };
    document.getElementById(iconMap[tabId]).classList.add('active');
}

function validarAcesso() {
    const keyInput = document.getElementById('user-key').value.trim();
    
    // Lógica de segurança: Aceita keys terminadas em THX
    if(keyInput.endsWith("THX")) {
        document.getElementById('login-screen').style.display = 'none';
        document.getElementById('menu-screen').style.display = 'block';
        showTab('aimbot');
    } else {
        alert("CHAVE INCORRETA!\n\nUse uma key válida gerada no site.");
    }
}

function toggleConsole(id) {
    const c = document.getElementById(id);
    c.style.display = c.style.display === 'block' ? 'none' : 'block';
}
