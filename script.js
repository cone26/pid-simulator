function simulate(Kp, Ki, Kd) {
  const dt = 0.1; // time steop: 0.1 second
  const steps = 150; // total steps
  const target = 100; // target value

  let val = 20; // starting valie
  let intergral = 0; //accumulated error (for I)
  let prevError = target - val; // previous error (for D)

  const result = [val];
  for (let i = 1; i < steps; i++) {
    const error = target - val;
    intergral += error * dt;
    const derivative = (error - prevError) / dt;
    const output = Kp * error + Ki * intergral + Kd * derivative;
    val += output * dt * 0.8;
    prevError = error;
    result.push(parseFloat(val.toFixed(2)));
  }

  return result;
}

// Draw chart
let chart = null;

function drawChart(data) {
  const labels = data.map((_, i) => (i * 0.1).toFixed(1));
  const targetLine = Array(data.length).fill(100);

  if (chart) chart.destroy();

  chart = new Chart(document.getElementById("pidChart"), {
    type: "line",
    data: {
      labels: labels,
      datasets: [
        {
          label: "Current value",
          data: data,
          borderColor: "#5B4FD9",
          pointRadius: 0,
          borderWidth: 2,
          tension: 0.3,
        },
        {
          label: "Target",
          data: targetLine,
          borderColor: "#0A8A5A",
          pointRadius: 0,
          borderWidth: 1.5,
          borderDash: [6, 4],
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { position: "top" } },
      scales: {
        x: { title: { display: true, text: "Time (s)" } },
        y: { title: { display: true, text: "Value" } },
      },
    },
  });
}

//  Update: called every time a slider moves
function update() {
  const Kp = parseFloat(document.getElementById("pSlider").value);
  const Ki = parseFloat(document.getElementById("iSlider").value);
  const Kd = parseFloat(document.getElementById("dSlider").value);

  // Update displayed numbers next to sliders
  document.getElementById("pVal").textContent = Kp.toFixed(1);
  document.getElementById("iVal").textContent = Ki.toFixed(1);
  document.getElementById("dVal").textContent = Kd.toFixed(1);

  // Run simulation and draw
  const vals = simulate(Kp, Ki, Kd);
  drawChart(vals);
}

//  Attach sliders to update()
["pSlider", "iSlider", "dSlider"].forEach((id) => {
  document.getElementById(id).addEventListener("input", update);
});

// First render
update();
