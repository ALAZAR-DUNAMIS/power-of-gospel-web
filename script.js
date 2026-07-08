// ዋናው ገጽ ሲጫን የተከማቸውን ይዘት ከLocalStorage ያመጣል
window.onload = function() {
    const saved = localStorage.getItem('lastContent');
    if (saved) {
        const item = JSON.parse(saved);
        const grid = document.getElementById("content-grid");
        grid.innerHTML += `
            <div class="card">
                <h3>${item.title}</h3>
                <p>አዲስ የ${item.type} ይዘት ተለቋል</p>
                <a href="#" class="btn">ይክፈቱ/ያዳምጡ</a>
            </div>`;
    }
};