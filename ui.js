export function successSearch(user) {
    const {avatar_url, name, bio, public_repos, html_url} = user;

    const card = document.getElementById('profile-card');
    const errorMessage = document.getElementById('error-message');

    errorMessage.style.display = 'none';
    card.style.display = 'block';


    document.getElementById('avatar').src = avatar_url;
    document.getElementById('name').innerText = name || "No Name Provided";
    document.getElementById('bio').innerText = bio || "No bio available.";
    document.getElementById('repos').innerText = public_repos;
    document.getElementById('profile-link').href = html_url;

}

export function errorSearch() {
    document.getElementById('profile-card').style.display = 'none';
    document.getElementById('error-message').style.display = 'block';

}