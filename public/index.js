const usernameH1 = document.getElementById("github-user-handle");
const usernameAnchor = document.getElementById("github-user-link");
const avatarImg = document.getElementById("github-user-avatar");

const reposParagraph = document.getElementById("repos");
const reposName = document.getElementById("github-repo-name");
const reposCreate = document.getElementById("github-repo-created");
const reposWatcher = document.getElementById("github-repo-watchers");
const reposContribute = document.getElementById("github-repo-contributors");

const apiKey = "";

const authedUserProfileUrl = "https://api.github.com/user";

function fetchXHR(url, callback) {
  const xhr = new XMLHttpRequest();
  //  -H "Authorization: Bearer <YOUR-TOKEN>" \
  xhr.open("GET", url, true);
  xhr.setRequestHeader("Authorization", `Bearer ${apiKey}`);

  xhr.onreadystatechange = () => {
    if (xhr.readyState === xhr.DONE && xhr.status === 200) {
      const data = JSON.parse(xhr.responseText);
      callback(data);
    }
  };

  xhr.send();
}
const useReposData = (reposData) => {
  const firstRepo = reposData[0];
  console.log(reposData);
  reposName.textContent = firstRepo.name;
  reposCreate.textContent = firstRepo.created_at;
  reposWatcher.textContent = firstRepo.watchers_count;
  reposContribute.textContent = firstRepo.subscribers_count;
};
const useProfileData = (profileData) => {
  console.log(profileData);
  usernameH1.textContent = profileData.login;
  usernameAnchor.href = profileData.html_url;
  avatarImg.src = profileData.avatar_url;

  fetchXHR(profileData.repos_url, useReposData);
};

fetchXHR(authedUserProfileUrl, useProfileData);
