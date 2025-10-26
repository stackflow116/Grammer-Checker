document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("checkBtn");
  const input = document.getElementById("inputText");
  const resultDiv = document.getElementById("result");

  
  button.addEventListener("click", async () => {
    const text = input.value.trim();
    if (!text) {
      alert("Please enter some text first.");
      return;
    }

    resultDiv.textContent = "Loading...";

    try {
      // 👇 call your Express endpoint (which will call the AI API)
      const response = await fetch("/api/check-grammar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ inputs: text }), // AI models expect "inputs"
      });

      const data = await response.json();

      if (response.ok) {
        resultDiv.innerHTML = `
          <p><strong>Original:</strong> ${text}</p>
          <p><strong>Corrected:</strong> ${data.correctedText}</p>
        `;
      } else {
        resultDiv.textContent = data.error || "Error from API.";
      }
    } catch (err) {
      console.error(err);
      resultDiv.textContent = "Network error.";
    }
  });
});
