// script.js - 第8組專案網頁動態控制器

document.addEventListener('DOMContentLoaded', () => {
    // 先加載文獻資料，再加載團隊資訊
    renderSourceTable(); 
    renderTeamTable();   
    renderPodcastSection();
});

// 1. 導覽列分頁動態切換
function switchTab(tabId) {
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach(panel => panel.classList.remove('active'));
    
    const targetBtn = document.getElementById('btn-' + tabId);
    const targetPanel = document.getElementById('tab-' + tabId);
    
    if (targetBtn) targetBtn.classList.add('active');
    if (targetPanel) targetPanel.classList.add('active');
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 2. 優先渲染表格：13 筆完全版正式學術參考文獻
function renderSourceTable() {
    const tbody = document.getElementById('source-table-body');
    if (!tbody) return;
    tbody.innerHTML = "";

    ProjectDB.sources.forEach(s => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><span class="src-badge">${s.type}</span></td>
            <td style="color: #ffffff;">${s.author}</td>
            <td style="font-weight: bold; color: var(--accent); white-space: nowrap;">${s.year}</td>
            <td style="color: #e2e8f0; font-weight: 500;">${s.title}</td>
            <td>${s.url ? `<a href="${s.url}" target="_blank" class="link-btn">連結 ↗</a>` : '<span style="color:#52525b; font-size:0.8rem;">專書/常規文獻</span>'}</td>
        `;
        tbody.appendChild(tr);
    });
}

// 3. 後續渲染表格：組員成員資訊 (僅系級、姓名、學號)
function renderTeamTable() {
    const tbody = document.getElementById('team-table-body');
    if (!tbody) return;
    tbody.innerHTML = "";

    ProjectDB.teamMembers.forEach(m => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td style="color: var(--primary-light); font-weight: bold;">${m.dept}</td>
            <td style="color: #ffffff; font-weight: 800;">${m.name}</td>
            <td style="font-family: monospace; color: var(--text-muted); font-size: 0.95rem;">${m.studentId}</td>
        `;
        tbody.appendChild(tr);
    });
}

// 4. 初始化 Podcast 區塊與全量對白腳本渲染
function renderPodcastSection() {
    const pData = ProjectDB.podcasts;
    
    const audioEl = document.getElementById('audio-player');
    if (audioEl) audioEl.src = pData.audioUrl;

    // 海報安全防禦自動偵測
    const posterBox = document.getElementById('poster-box');
    if (posterBox) {
        const imgTest = new Image();
        imgTest.src = pData.posterUrl;
        imgTest.onload = function() {
            posterBox.innerHTML = `<img src="${pData.posterUrl}" alt="Podcast Poster" class="poster-img">`;
        };
        imgTest.onerror = function() {
            posterBox.innerHTML = `
                <div class="poster-fallback">
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="color:var(--primary-light); margin-bottom:12px;">
                        <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/>
                        <path d="M19 10v1a7 7 0 0 1-14 0v-1M12 19v4M8 23h8"/>
                    </svg>
                    <h3 style="color:#ffffff; font-size:1.1rem; margin-bottom:4px;">${pData.showName}</h3>
                    <p style="color:var(--text-muted); font-size:0.75rem; padding:0 16px;">海報提示：將海報命名為 ${pData.posterUrl} 移入同資料夾即可自動替換</p>
                </div>
            `;
        };
    }

    // 全量對白腳本一鍵無差別渲染
    const scriptBox = document.getElementById('script-display');
    if (scriptBox) {
        scriptBox.innerHTML = "";
        pData.script.forEach(line => {
            const div = document.createElement('div');
            div.className = "script-line animate-fadeIn";
            div.innerHTML = `<span class="speaker-tag">${line.speaker}：</span><span>${line.text}</span>`;
            scriptBox.appendChild(div);
        });
    }
}