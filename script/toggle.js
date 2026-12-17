// =====================================================
// 1. 빛줄기마다 순서 번호(--r)를 붙임 → 차례로 뻗어 나오게
// =====================================================
document.querySelectorAll(".rays .ray").forEach((ray, r) => {
  ray.style.setProperty("--r", r);
});

// =====================================================
// 2. 빛을 클릭(터치)하면 .lit 이 켜져서 일출색으로 고정
//    (모바일은 hover가 없으니 터치로)
// =====================================================
document.querySelectorAll(".rays .ray").forEach((ray) => {
  ray.addEventListener("click", () => ray.classList.toggle("lit"));
});

// =====================================================
// 3. 빛이 마우스 쪽으로 살짝 끌려감
//    빛을 다시 그리지 않고 레이어를 통째로 옮겨서(translate) 가벼움
//    마우스가 멈추면 계산도 멈춤
// =====================================================
const poster = document.querySelector(".poster");
const layers = document.querySelectorAll(".rays, .sparkles");

let x = 0,
  y = 0; // 지금 옮겨진 거리 (px)
let targetX = 0,
  targetY = 0; // 옮기고 싶은 거리 (px)
let running = false;

poster.addEventListener("pointermove", (e) => {
  const rect = poster.getBoundingClientRect();
  const s = getComputedStyle(poster);
  // 빛의 중심 위치 (px)
  const cx = rect.width * parseFloat(s.getPropertyValue("--cx"));
  const cy = rect.height * parseFloat(s.getPropertyValue("--cy"));
  // 마우스와 중심 사이 거리의 6%만큼만 끌려감
  targetX = (e.clientX - rect.left - cx) * 0.06;
  targetY = (e.clientY - rect.top - cy) * 0.06;
  start();
});

poster.addEventListener("pointerleave", () => {
  targetX = 0;
  targetY = 0;
  start();
});

function start() {
  if (!running) {
    running = true;
    requestAnimationFrame(animate);
  }
}

// 목표까지 8%씩 다가감 → 거의 도착하면 멈춤
function animate() {
  x += (targetX - x) * 0.08;
  y += (targetY - y) * 0.08;
  layers.forEach((layer) => (layer.style.translate = `${x}px ${y}px`));

  if (Math.abs(targetX - x) > 0.3 || Math.abs(targetY - y) > 0.3) {
    requestAnimationFrame(animate);
  } else {
    running = false;
  }
}
