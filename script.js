// 페이지가 로드되면 실행
document.addEventListener("DOMContentLoaded", function () {
  console.log("포트폴리오 웹페이지가 로드되었습니다.");

  // 프로젝트 카드 클릭 시 간단한 알림 표시
  const projectCards = document.querySelectorAll(".project-card");

  projectCards.forEach(function (card) {
    card.addEventListener("click", function () {
      const title = card.querySelector("h3").innerText;
      alert(title + " 프로젝트를 선택했습니다.");
    });
  });
});