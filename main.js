const logo = document.getElementById("logo");
const menu = document.getElementById("menu");

if (logo && menu) {
    logo.addEventListener("click", () => {
        menu.classList.toggle("active");
    });
}

// ===== NHẠC NỀN =====

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

if (music) {

    // Khôi phục vị trí nhạc
    window.addEventListener("load", () => {

        const savedTime = localStorage.getItem("musicTime");

        if (savedTime) {
            music.currentTime = parseFloat(savedTime);
        }

        music.play().catch(() => {});
    });

    // Lưu vị trí nhạc mỗi giây
    setInterval(() => {
        localStorage.setItem(
            "musicTime",
            music.currentTime
        );
    }, 1000);

    // Nút bật tắt nhạc
    if (musicBtn) {

        musicBtn.addEventListener("click", () => {

            if (music.paused) {
                music.play();
                musicBtn.innerHTML = "🔊";
            } else {
                music.pause();
                musicBtn.innerHTML = "🔇";
            }

        });

    }
}

// ===== MENU =====

const item1 = document.querySelector(".item1");
const item2 = document.querySelector(".item2");
const item3 = document.querySelector(".item3");
const item4 = document.querySelector(".item4");
const item5 = document.querySelector(".item5");

if(item1){
    item1.onclick = () => {
        location.href = "thanhvien.html";
    };
}

if(item2){
    item2.onclick = () => {
        location.href = "lichsu.html";
    };
}

if(item3){
    item3.onclick = () => {
        location.href = "muctieu.html";
    };
}

if(item4){
    item4.onclick = () => {
        location.href = "thanhtuu.html";
    };
}

if(item5){
    item5.onclick = () => {
        location.href = "tuonglai.html";
    };
}

let angle = 0;

function orbit(){

    const items =
    document.querySelectorAll(".menu-item");

    angle += 0.3;

    items.forEach((item,index)=>{

        const radius = 250;

        const a =
        (angle + index*72)
        * Math.PI / 180;

        const x =
        Math.cos(a)*radius;

        const y =
        Math.sin(a)*radius;

        if(menu.classList.contains("active")){

            item.style.opacity = "1";

            item.style.transform =
            `translate(-50%,-50%)
            translate(${x}px,${y}px)`;

        }

    });

    requestAnimationFrame(orbit);

}

orbit();