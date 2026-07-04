const BASE_URL = "https://api.github.com";

async function handleResponse(response) {
  if (!response.ok) {
    if (response.status === 404) {
      throw new Error("Kullanıcı veya repository bulunamadı.");
    }

    if (response.status === 403) {
      throw new Error("API limitine ulaşıldı. Biraz sonra tekrar deneyin.");
    }

    throw new Error("Bir hata oluştu. Lütfen tekrar deneyin.");
  }

  return response.json();
}

export async function getUser(username) {
  const response = await fetch(`${BASE_URL}/users/${username}`);
  return handleResponse(response);
}

export async function getUserRepos(username) {
  const response = await fetch(
    `${BASE_URL}/users/${username}/repos?per_page=100&sort=updated`
  );
  return handleResponse(response);
}

export async function getRepoDetail(username, repoName) {
  const response = await fetch(`${BASE_URL}/repos/${username}/${repoName}`);
  return handleResponse(response);
}