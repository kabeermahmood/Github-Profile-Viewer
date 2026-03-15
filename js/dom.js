const searchButton = document.getElementById("search-btn");
const usernameInput = document.getElementById("username-input");
const profileSection = document.getElementById("profile-section");
const errorSection = document.getElementById("error-section");
const loadingSection = document.getElementById("loading-section");

export function getUsername() {
  return usernameInput.value.trim();
}

export function showLoading() {
  profileSection.classList.add("hidden");
  errorSection.classList.add("hidden");
  loadingSection.classList.remove("hidden");
  searchButton.disabled = true;
  searchButton.textContent = "Searching...";
}

export function hideLoading() {
  loadingSection.classList.add("hidden");
  searchButton.disabled = false;
  searchButton.textContent = "Search";
}

export function showError(message) {
  profileSection.classList.add("hidden");
  errorSection.classList.remove("hidden");
  document.getElementById("error-message").textContent = message;
}

export function renderProfile(user, repos) {
  errorSection.classList.add("hidden");
  profileSection.classList.remove("hidden");

  document.getElementById("avatar").src = user.avatar_url;
  document.getElementById("avatar").alt = `${user.login}'s avatar`;
  document.getElementById("name").textContent = user.name || user.login;
  document.getElementById("username").textContent = `@${user.login}`;
  document.getElementById("bio").textContent = user.bio || "No bio available.";
  document.getElementById("location").textContent = user.location
    ? `📍 ${user.location}`
    : "";

  document.getElementById("repos-count").textContent = user.public_repos;
  document.getElementById("followers-count").textContent = user.followers;
  document.getElementById("following-count").textContent = user.following;

  const reposList = document.getElementById("repos-list");
  reposList.innerHTML = "";

  repos.forEach((repo) => {
    const repoCard = document.createElement("div");
    repoCard.className = "repo-card";

    const repoName = document.createElement("a");
    repoName.href = repo.html_url;
    repoName.target = "_blank";
    repoName.rel = "noopener noreferrer";
    repoName.className = "repo-name";
    repoName.textContent = repo.name;

    const repoDesc = document.createElement("p");
    repoDesc.className = "repo-description";
    repoDesc.textContent = repo.description || "No description";

    const repoMeta = document.createElement("div");
    repoMeta.className = "repo-meta";

    if (repo.language) {
      const langSpan = document.createElement("span");
      langSpan.className = "repo-language";
      langSpan.innerHTML = `<span class="lang-dot"></span> ${repo.language}`;
      repoMeta.appendChild(langSpan);
    }

    const starsSpan = document.createElement("span");
    starsSpan.className = "repo-stars";
    starsSpan.textContent = `⭐ ${repo.stargazers_count}`;
    repoMeta.appendChild(starsSpan);

    repoCard.appendChild(repoName);
    repoCard.appendChild(repoDesc);
    repoCard.appendChild(repoMeta);
    reposList.appendChild(repoCard);
  });
}
