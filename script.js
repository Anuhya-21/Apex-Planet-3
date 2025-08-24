function checkAnswer(ans) {
  const result = document.getElementById("quizResult");
  if (ans === "b") {
    result.textContent = "✅ Correct! JS stands for JavaScript.";
    result.style.color = "green";
  } else {
    result.textContent = "❌ Wrong answer, try again.";
    result.style.color = "red";
  }
}
async function getJoke() {
  try {
    const response = await fetch("https://official-joke-api.appspot.com/random_joke");
    const data = await response.json();
    document.getElementById("apiData").textContent = data.setup + " - " + data.punchline;
  } catch (error) {
    document.getElementById("apiData").textContent = "⚠ Failed to load joke.";
  }
}
