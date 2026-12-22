fetch("header.html")
    .then(res => res.text())
    .then(data => {
        document.getElementById("header").innerHTML = data;

        // HTML이 삽입된 다음 실행
        const barWarp = document.querySelector(".bar_wrap");
        const fullMenu = document.querySelector(".full_menu");
        const xBtn = document.querySelector(".x_btn");
        const menuTitle = document.querySelectorAll(".full_menu_title");
        const subMenu = document.querySelectorAll(".full_subMenu");

        barWarp.addEventListener("click", () => {
            fullMenu.classList.add("active");
        });

        xBtn.addEventListener("click", () => {
            fullMenu.classList.remove("active");
        });

        menuTitle.forEach((menu, index) => {
            menu.addEventListener("click", () => {

                const isopen = subMenu[index].classList.contains("active");

                menuTitle.forEach(title => {
                    title.classList.remove("active");
                });

                subMenu.forEach(menu => {
                    menu.classList.remove("active");
                });

                if (!isopen) {
                    menu.classList.add("active");
                    subMenu[index].classList.add("active");
                }
            });
        });

        document.addEventListener("keydown", (e) => {
            if(e.key === "Escape") {
                fullMenu.classList.remove("active");
            }
        });
    });