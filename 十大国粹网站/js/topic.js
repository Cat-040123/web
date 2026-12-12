/* ===========================================================
   华夏十粹 · 中医 / 茶道 / 京剧专题页交互
   1) 通用选项卡：药材、六大茶类、工夫茶步骤、脸谱色彩共用一套逻辑
   2) 步骤前后切换：仅工夫茶步骤使用
   3) 本页目录滚动高亮：根据阅读位置自动标记当前章节
   说明：所有功能都先判断页面上是否存在对应元素，
        因此各专题页分别引入同一份 topic.js 也不会报错。
   =========================================================== */

(function () {
    "use strict";

    /* ---------- 工具：根据 id 找到对应的选项卡面板 ---------- */
    function getPanel(tab) {
        var panelId = tab.getAttribute("aria-controls");
        return panelId ? document.getElementById(panelId) : null;
    }

    /* ---------- 1. 通用选项卡 ---------- */
    var tabGroups = document.querySelectorAll("[data-tabs]");

    for (var g = 0; g < tabGroups.length; g++) {
        (function (group) {
            var tabs = group.querySelectorAll('[role="tab"]');
            var currentLabel = group.querySelector("[data-tab-current]");
            var prevBtn = group.querySelector("[data-prev]");
            var nextBtn = group.querySelector("[data-next]");

            if (tabs.length === 0) {
                return;
            }

            function activate(index, focusTab) {
                // 让索引始终落在合法范围内
                if (index < 0) {
                    index = 0;
                }
                if (index > tabs.length - 1) {
                    index = tabs.length - 1;
                }

                for (var i = 0; i < tabs.length; i++) {
                    var tab = tabs[i];
                    var panel = getPanel(tab);
                    var selected = i === index;

                    tab.setAttribute("aria-selected", selected ? "true" : "false");
                    tab.tabIndex = selected ? 0 : -1;
                    if (selected) {
                        tab.classList.add("on");
                    } else {
                        tab.classList.remove("on");
                    }

                    if (panel) {
                        panel.hidden = !selected;
                        if (selected) {
                            panel.classList.add("active");
                        } else {
                            panel.classList.remove("active");
                        }
                    }
                }

                // 工夫茶步骤右下角的 01 / 06
                if (currentLabel) {
                    var number = index + 1;
                    currentLabel.innerHTML = number < 10 ? "0" + number : String(number);
                }

                // 第一步不能再“上一步”，最后一步不能再“下一步”
                if (prevBtn) {
                    prevBtn.disabled = index === 0;
                }
                if (nextBtn) {
                    nextBtn.disabled = index === tabs.length - 1;
                }

                if (focusTab) {
                    tabs[index].focus();
                }
            }

            // 点击选项卡
            for (var t = 0; t < tabs.length; t++) {
                tabs[t].addEventListener("click", function () {
                    var index = Array.prototype.indexOf.call(tabs, this);
                    activate(index, false);
                });

                // 键盘左右方向键切换，兼顾无障碍操作
                tabs[t].addEventListener("keydown", function (event) {
                    var index = Array.prototype.indexOf.call(tabs, this);
                    var nextIndex = null;

                    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
                        nextIndex = (index + 1) % tabs.length;
                    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
                        nextIndex = (index - 1 + tabs.length) % tabs.length;
                    } else if (event.key === "Home") {
                        nextIndex = 0;
                    } else if (event.key === "End") {
                        nextIndex = tabs.length - 1;
                    }

                    if (nextIndex !== null) {
                        event.preventDefault();
                        activate(nextIndex, true);
                    }
                });
            }

            if (prevBtn) {
                prevBtn.addEventListener("click", function () {
                    var selected = group.querySelector('[role="tab"][aria-selected="true"]');
                    var index = Array.prototype.indexOf.call(tabs, selected);
                    activate(index - 1, false);
                });
            }

            if (nextBtn) {
                nextBtn.addEventListener("click", function () {
                    var selected = group.querySelector('[role="tab"][aria-selected="true"]');
                    var index = Array.prototype.indexOf.call(tabs, selected);
                    activate(index + 1, false);
                });
            }

            // 以 HTML 中 aria-selected="true" 的项作为初始页
            var initial = 0;
            for (var s = 0; s < tabs.length; s++) {
                if (tabs[s].getAttribute("aria-selected") === "true") {
                    initial = s;
                }
            }
            activate(initial, false);
        })(tabGroups[g]);
    }

    /* ---------- 2. 本页目录：滚动到哪一章，就高亮哪一章 ---------- */
    var sectionNav = document.querySelector(".tp-section-nav");

    if (sectionNav) {
        var navLinks = sectionNav.querySelectorAll('a[href^="#"]');
        var sections = [];

        for (var n = 0; n < navLinks.length; n++) {
            var targetId = navLinks[n].getAttribute("href").slice(1);
            var section = document.getElementById(targetId);
            if (section) {
                sections.push({
                    link: navLinks[n],
                    node: section
                });
            }
        }

        function setCurrentLink(current) {
            for (var i = 0; i < sections.length; i++) {
                if (sections[i] === current) {
                    sections[i].link.className = "active";
                    sections[i].link.setAttribute("aria-current", "location");
                } else {
                    sections[i].link.className = "";
                    sections[i].link.removeAttribute("aria-current");
                }
            }
        }

        function updateScrollSpy() {
            if (sections.length === 0) {
                return;
            }

            // 目录吸顶后，预留 150px 的阅读偏移量
            var marker = window.pageYOffset + 160;
            var current = sections[0];

            for (var j = 0; j < sections.length; j++) {
                var top = sections[j].node.getBoundingClientRect().top + window.pageYOffset;
                if (top <= marker) {
                    current = sections[j];
                }
            }

            // 到达页面底部时，无论最后一章多高，都高亮最后一项
            var scrollBottom = window.pageYOffset + window.innerHeight;
            if (scrollBottom >= document.documentElement.scrollHeight - 8) {
                current = sections[sections.length - 1];
            }

            setCurrentLink(current);
        }

        window.addEventListener("scroll", updateScrollSpy, { passive: true });
        window.addEventListener("resize", updateScrollSpy);
        updateScrollSpy();
    }
})();
