document.addEventListener("DOMContentLoaded", () => {
    // Handle file selection and display file name
    document.querySelectorAll(".file-input").forEach((input) => {
      input.addEventListener("change", function () {
        const chapter = this.name.split("_")[2];
        const fileName = this.files.length > 0 ? this.files[0].name : "Không có file nào được chọn";
        document.getElementById(`name_chuong_${chapter}`).textContent = fileName;
  
        // Enable upload button if a file is selected
        const btn = this.closest("tr").querySelector(".btn-upload");
        if (this.files.length > 0) {
          btn.textContent = "Tải lên";
          btn.classList.remove("uploaded");
          btn.disabled = false;
        }
      });
    });
  
    // Auto-hide messages after a few seconds
    const msg = document.querySelector(".message");
    if (msg) {
      setTimeout(() => {
        msg.classList.add("fade-out");
        setTimeout(() => msg.remove(), 600);
      }, 3000);
    }
  });