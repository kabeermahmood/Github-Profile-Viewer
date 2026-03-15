const BASE_URL = "https://api.github.com";

export async function fetchUserProfile(username) {
  const response = await fetch(`${BASE_URL}/users/${username}`);

  if (response.status === 404) {
    throw new Error("USER_NOT_FOUND");
  }

  if (!response.ok) {
    throw new Error("NETWORK_ERROR");
  }

  return await response.json();
}

export async function fetchUserRepos(username) {
  const response = await fetch(
    `${BASE_URL}/users/${username}/repos?sort=updated&per_page=6`
  );

  if (!response.ok) {
    throw new Error("NETWORK_ERROR");
  }

  return await response.json();
}
