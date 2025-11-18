document.addEventListener("DOMContentLoaded", () => {
  if (!scoresData || scoresData.length === 0) return;

  const scores = scoresData;

  // Phân chia điểm thành các bins từ 0 -> 10
  const bins = Array(11).fill(0);
  scores.forEach(d => {
    const idx = Math.min(Math.floor(d), 10);
    bins[idx]++;
  });

  const ctx = document.getElementById("chartPhanBo").getContext("2d");
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: Array.from({length: 11}, (_, i) => i),
      datasets: [{
        label: 'Số sinh viên theo điểm',
        data: bins,
        backgroundColor: 'rgba(54, 162, 235, 0.6)'
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true } }
    }
  });
});
