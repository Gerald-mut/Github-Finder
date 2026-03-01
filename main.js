import { getUsername } from "./api.js";
import { successSearch, errorSearch } from "./ui.js";

const searchBtn = document.getElementById('search-btn');
const searchInput = document.getElementById('search-input');

searchBtn.addEventListener('click', async () => {
    const username = searchInput.value.trim();
    if(username === "") return;
    searchBtn.innerText = "Loading...";
    const data = await getUsername(username);
    if(data) {
        successSearch(data);
    } else {
        errorSearch();
    }
    searchBtn.innerText = "Search";

})