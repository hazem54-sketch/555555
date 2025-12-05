let workouts = JSON.parse(localStorage.getItem("workouts")) || [];
let chart;

function addWorkout() {
  const member = document.getElementById("member").value;
  const exercise = document.getElementById("exercise").value;
  const weight = document.getElementById("weight").value;
  const reps = document.getElementById("reps").value;
  const date = document.getElementById("date").value;

  if (!member || !exercise || !weight || !reps || !date) return;

  const workout = { member, exercise, weight, reps, date };
  workouts.push(workout);
  localStorage.setItem("workouts", JSON.stringify(workouts));

  displayWorkouts();
  drawChart();
}

function deleteWorkout(index) {
  workouts.splice(index, 1);
  localStorage.setItem("workouts", JSON.stringify(workouts));
  displayWorkouts();
  drawChart();
}

function displayWorkouts() {
  const table = document.getElementById("workoutTable");
  table.innerHTML = "";

  workouts.forEach((w, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${w.member}</td>
      <td>${w.exercise}</td>
      <td>${w.weight}</td>
      <td>${w.reps}</td>
      <td>${w.date}</td>
      <td><button onclick="deleteWorkout(${index})">❌</button></td>
    `;
    table.appendChild(row);
  });

  document.getElementById("displayWorkouts").textContent = workouts.length;
}

function saveStats() {
  const weight = document.getElementById("bodyWeight").value;
  const fat = document.getElementById("bodyFat").value;

  if (weight >= 0) {
  localStorage.setItem("bodyWeight", weight);
  localStorage.setItem("bodyFat", fat);

  }
  else{
    alert("Error weight can't be negative number");
  }

  

  displayStats();
}

function displayStats() {
  const weight = localStorage.getItem("bodyWeight");
  const fat = localStorage.getItem("bodyFat");

  document.getElementById("displayWeight").textContent = weight ? weight + " kg" : "--";
  document.getElementById("displayFat").textContent = fat ? fat + "%" : "--";
}

function exportToExcel() {
  let csv = "Member,Exercise,Weight,Reps,Date\n";
  workouts.forEach(w => {
    csv += `${w.member},${w.exercise},${w.weight},${w.reps},${w.date}\n`;
  });

  const blob = new Blob([csv], { type: "text/csv" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "powerlift_progress.csv";
  link.click();
}

function drawChart() {
  const ctx = document.getElementById("progressChart");
  const weights = workouts.map(w => w.weight);

  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: "line",
    data: {
      labels: weights.map((_, i) => i + 1),
      datasets: [{
        label: "Weight Progress",
        data: weights,
        borderWidth: 2,
        fill: false
      }]
    }
  });
}

displayWorkouts();
displayStats();
drawChart();

