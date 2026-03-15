import { fetchUserProfile, fetchUserRepos } from "./api.js";
import {
  getUsername,
  showLoading,
  hideLoading,
  showError,
  renderProfile,
} from "./dom.js";

async function handleSearch() {
  const username = getUsername();

  if (!username) {
    showError("Please enter a GitHub username.");
    return;
  }

  showLoading();

  try {
    const [user, repos] = await Promise.all([
      fetchUserProfile(username),
      fetchUserRepos(username),
    ]);
    renderProfile(user, repos);
  } catch (error) {
    if (error.message === "USER_NOT_FOUND") {
      showError("User not found. Please check the username and try again.");
    } else {
      showError("Something went wrong. Please try again later.");
    }
  } finally {
    hideLoading();
  }
}

document.getElementById("search-btn").addEventListener("click", handleSearch);

document.getElementById("username-input").addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    handleSearch();
  }
});
