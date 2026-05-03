const form = document.getElementById("searchForm");
const input = document.getElementById("wordInput");
const resultDiv = document.getElementById("result");
const errorDiv = document.getElementById("error");
const themeToggle = document.getElementById("themeToggle");
const savedList = document.getElementById("savedWords");

let savedWords = [];

// SEARCH FUNCTION
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const word = input.value.trim();

  if (!word) return;

  resultDiv.innerHTML = "";
  errorDiv.classList.add("hidden");

  try {
    const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
    
    if (!res.ok) throw new Error("Word not found");

    const data = await res.json();
    displayResult(data[0]);

  } catch (error) {
    showError("Word not found");
  }
});

// DISPLAY RESULTS
function displayResult(data) {
  const word = data.word;
  const meanings = data.meanings;

  // get available audio
  const audioUrl = data.phonetics.find(p => p.audio)?.audio;

  let html = `<h2>${word}</h2>`;

  // AUDIO BUTTON 
  if (audioUrl) {
    html += `
      <button onclick="playAudio('${audioUrl}')">
        Play Pronunciation
      </button>
    `;
  } else {
    html += `<p><em>No audio available</em></p>`;
  }

  meanings.forEach(m => {
    html += `<p><strong>Part of Speech:</strong> ${m.partOfSpeech}</p>`;

    m.definitions.forEach(def => {
      html += `<p>Definition: ${def.definition}</p>`;
      if (def.example) {
        html += `<p><em>Example: ${def.example}</em></p>`;
      }
    });
  });

  html += `<button onclick="saveWord('${word}')">Save Word</button>`;

  resultDiv.innerHTML = html;


resultDiv.classList.remove("show");

setTimeout(() => {
  resultDiv.classList.add("show");
}, 50);
}

//PLAY AUDIO
function playAudio(url) {
  const audio = new Audio(url);
  audio.play().catch(err => {
    console.log("Audio playback failed:", err);
    alert("Audio not available or blocked by browser");
  });
}

// ERROR HANDLING
function showError(message) {
  errorDiv.textContent = message;
  errorDiv.classList.remove("hidden");
}

// SAVE WORD
function saveWord(word) {
  if (!savedWords.includes(word)) {
    savedWords.push(word);
    renderSavedWords();
  }
}

// DISPLAY SAVED WORDS
function renderSavedWords() {
  savedList.innerHTML = "";

  savedWords.forEach(w => {
    const li = document.createElement("li");
    li.textContent = w;
    li.classList.add("saved");
    savedList.appendChild(li);
  });
}

