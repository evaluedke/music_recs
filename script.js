// This file builds the pages. The texts live in moods.js and pieces.js,
// so you only need to come here to change HOW things are shown.


// ---------- START PAGE ----------

function showMoodCards() {
  const container = document.getElementById("mood-cards");

  container.innerHTML = moods.map(mood => `
    <a class="card ${mood.special ? "special" : ""}" href="mood.html?id=${mood.id}">
      <img class="icon" src="icons/${mood.icon}.png" alt="">
      <div>
        <h3>${mood.title}</h3>
        ${mood.teaser ? `<p>${mood.teaser}</p>` : ""}
      </div>
    </a>
  `).join("");
    // Snow on the Christmas banner
  document.querySelectorAll(".card.special").forEach(card => makeSnow(card, 25));
}

// ---------- MOOD PAGE ----------

function showMoodPage() {
  const container = document.getElementById("mood-page");

  // Read the id from the address: mood.html?id=triumph -> "triumph"
  const id = new URLSearchParams(window.location.search).get("id");
  const mood = moods.find(m => m.id === id);

  if (!mood) {
    container.innerHTML = "<p>Sorry, this mood doesn't exist.</p>";
    return;
  }

  document.title = mood.title + " – Classical picks";

  const first = pieces[mood.startWith];

  container.innerHTML = `
    <div class="mood-icon"><img class="icon" src="icons/${mood.icon}.png" alt=""></div>
    <h1>${mood.title}</h1>
    ${mood.text.map(paragraph => `<p>${paragraph}</p>`).join("")}
    ${playlistButton(mood)}
    ${mood.sections.map(sectionHtml).join("")}
  `;
    // Snow over the whole Christmas page
  if (mood.special) makeSnow(document.body, 50);
}

function playlistButton(mood) {
  if (mood.spotify === "") {
    return `<p class="coming-soon">Spotify playlist coming soon.</p>`;
  }

  // Turns a normal link (open.spotify.com/playlist/...)
  // into the player address (open.spotify.com/embed/playlist/...)
  const embedLink = mood.spotify.replace("open.spotify.com/", "open.spotify.com/embed/");

  return `
    <iframe class="spotify" src="${embedLink}" loading="lazy"
      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>
    <p><a href="${mood.spotify}" target="_blank" rel="noopener">Open in Spotify</a></p>
  `;
}

function sectionHtml(section) {
  return `
    <section>
      <h2>${section.heading}</h2>
      ${section.pieces.map(pieceHtml).join("")}
    </section>
  `;
}

function pieceHtml(id) {
  const piece = pieces[id];

  // Helps you find typos: the id in moods.js must exist in pieces.js
  if (!piece) {
    console.error("No piece with this id in pieces.js:", id);
    return "";
  }

  const details = [piece.performers, piece.length].filter(Boolean).join(" · ");
  const searchText = encodeURIComponent(`${piece.composer} ${piece.title} ${piece.performers}`);

  return `
    <article class="piece" id="${id}">
      <h3>${piece.composer}: ${piece.title}</h3>
      <p class="details">
        ${details}
      </p>
      <p>${piece.story}</p>
      <p><strong>Listen for:</strong> ${piece.listenFor}</p>
    </article>
  `;
}


// ---------- START: run the function that fits the current page ----------

if (document.getElementById("mood-cards")) showMoodCards();
if (document.getElementById("mood-page")) showMoodPage();
