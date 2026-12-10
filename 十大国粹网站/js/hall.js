/* =============================================================
   展厅公共脚本：只做两件小事 —— 点小图看大图、点按钮回顶部
   （不用事件监听、不用观察器，全部靠 HTML 里的 onclick 触发）
   ============================================================= */
function showPic(src) {
    document.getElementById("lightbox").className = "lightbox open";
    document.getElementById("lightbox-img").src = src;
}

function closePic() {
    document.getElementById("lightbox").className = "lightbox";
    document.getElementById("lightbox-img").src = "";
}

function goTop() {
    window.scrollTo(0, 0);
}
