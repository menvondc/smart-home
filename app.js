document.addEventListener("DOMContentLoaded", function () {
  const body = document.body;
  const themeToggle = document.getElementById("themeToggle");

  // 1. XỬ LÝ DARK MODE (LƯU TRẠNG THÁI VÀO BỘ NHỚ)
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    body.classList.add("dark-mode");
    if(themeToggle) themeToggle.checked = true;
  }

  if (themeToggle) {
    themeToggle.addEventListener("change", function() {
      if (this.checked) {
        body.classList.add("dark-mode");
        localStorage.setItem("theme", "dark");
      } else {
        body.classList.remove("dark-mode");
        localStorage.setItem("theme", "light");
      }
    });
  }

  // 2. HÀM BẬT/TẮT ĐÈN CHUNG
  function wireLight(imgId, onId, offId) {
    const img = document.getElementById(imgId);
    const onBtn = document.getElementById(onId);
    const offBtn = document.getElementById(offId);

    if (img && onBtn && offBtn) {
      onBtn.onclick = () => img.src = "https://www.w3schools.com/js/pic_bulbon.gif";
      offBtn.onclick = () => img.src = "https://www.w3schools.com/js/pic_bulboff.gif";
    }
  }
  // Gán cho các đèn (nếu có trong trang)
  wireLight("denId_01", "btnOnId_01", "btnOffId_01");
  wireLight("denId_02", "btnOnId_02", "btnOffId_02");
  wireLight("denId_03", "btnOnId_03", "btnOffId_03");

  // 3. SLIDER NGANG (DIMMER)
  const slider = document.getElementById("sliderNgangId");
  const valDisplay = document.getElementById("sliderNgangValue");
  const bulbDimmer = document.getElementById("bulb01");

  if (slider) {
    slider.oninput = function() {
      valDisplay.textContent = this.value;
      if(bulbDimmer) bulbDimmer.style.opacity = this.value / 10;
    };
  }

  // 4. ROUND SLIDER (NHIỆT ĐỘ & ĐỘ ẨM)
  if (window.jQuery && $.fn.roundSlider) {
    // Slider nhiệt độ (Màu đỏ)
    $("#sliderTronId_01").roundSlider({
      sliderType: "min-range", width: 22, radius: 95, value: 28, max: 50,
      circleShape: "half-top", rangeColor: "#e74c3c", handleShape: "dot", showTooltip: true
    });
    
    // Slider độ ẩm (Màu xanh)
    $("#sliderTronId_02").roundSlider({
      sliderType: "min-range", width: 22, radius: 95, value: 65, max: 100,
      circleShape: "half-top", rangeColor: "#007bff", handleShape: "dot", showTooltip: true
    });
  }
});