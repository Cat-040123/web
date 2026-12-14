/* 首页轮播：只换类名，靠 CSS 决定显示哪一屏（约 20 行） */
var nowSlide = 1;
var totalSlide = 11;

function showSlide(k) {
    for (var i = 1; i <= totalSlide; i++) {
        document.getElementById("s" + i).className = "slide";
        document.getElementById("d" + i).className = "";
    }
    document.getElementById("s" + k).className = "slide active";
    document.getElementById("d" + k).className = "on";
    nowSlide = k;
}

function nextSlide() {
    showSlide(nowSlide % totalSlide + 1);
}

function prevSlide() {
    showSlide(nowSlide === 1 ? totalSlide : nowSlide - 1);
}

/* 十一屏（品牌首屏 + 十种国粹）只在首页存在，其它页面不启动定时器 */
if (document.getElementById("s1")) {
    setInterval(nextSlide, 5000);
}
