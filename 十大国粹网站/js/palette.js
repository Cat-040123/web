/* ===========================================================
   子页色卡交互（武术页、刺绣页专用）
   说明：这一版站点的 main.js 只负责首页轮播，色卡的点击逻辑
        单独放在这里，哪一页需要就在页面末尾多引一行。
        写法照旧：先找元素，找不到就跳过，不影响其它页面。
   用法：色卡 .swatch 上要带 data-index（1 开始）、
        data-name（名称）、data-text（说明）；
        说明框是一个 id="palette-result" 的元素。
   =========================================================== */

var swatchList = document.querySelectorAll(".swatch");
var swatchText = document.getElementById("palette-result");

if (swatchList.length > 0 && swatchText) {
    for (var s = 0; s < swatchList.length; s++) {
        swatchList[s].addEventListener("click", function () {
            var total = swatchList.length;

            /* 先把所有色卡恢复成默认：序号要和 DOM 顺序一致，
               CSS 里 swatch-1 ~ swatch-4 决定圆点颜色；最后一张保留 last 去右边距 */
            for (var t = 0; t < total; t++) {
                if (t === total - 1) {
                    swatchList[t].className = "swatch swatch-" + (t + 1) + " last";
                } else {
                    swatchList[t].className = "swatch swatch-" + (t + 1);
                }
            }

            /* 再给被点中的这张加高亮 */
            var pos = this.getAttribute("data-index");
            if (pos === "" + total) {
                this.className = "swatch swatch-" + pos + " last on";
            } else {
                this.className = "swatch swatch-" + pos + " on";
            }

            /* 把这张卡上的说明写进下方结果框 */
            swatchText.innerHTML = "<strong>" + this.getAttribute("data-name") + "</strong>：" +
                this.getAttribute("data-text");
        });
    }
}