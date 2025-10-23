const accessKey = "FArWPR40gRfKmYsi82IUqW3x7jz8d8WfRqPdA1gB91E";

let btnXHR = document.getElementById('xhrSearch');
let btnFetch = document.getElementById('fetchSearch');
let btnAsync = document.getElementById('asyncSearch');
let searchText = document.querySelector('header input[type="text"]');
let searchResults = document.getElementById("searchResults");

btnXHR.addEventListener("click", function() {
  searchResults.innerHTML = "";
  fetchUnsplash_UsingXHR(searchText.value);
});

btnFetch.addEventListener("click", function() {
  searchResults.innerHTML = "";
  fetchUnsplash_UsingFetch(searchText.value);
});

btnAsync.addEventListener("click", function() {
  searchResults.innerHTML = "";
  fetchUnsplash_UsingAsync(searchText.value);
});

function fetchUnsplash_UsingXHR(keyword) {
  if (!keyword) return;

  const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(keyword)}&per_page=8&client_id=${accessKey}`;
  const xhr = new XMLHttpRequest();

  xhr.addEventListener("readystatechange", function() {
    if (xhr.readyState === 4 && xhr.status === 200) {
      let response = JSON.parse(xhr.responseText);
      processResponse(response.results);
    }
  });

  xhr.open("GET", url);
  xhr.send();
}

function fetchUnsplash_UsingFetch(keyword) {
  if (!keyword) return;

  const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(keyword)}&per_page=8&client_id=${accessKey}`;
  fetch(url)
    .then(response => response.json())
    .then(data => processResponse(data.results));
}

async function fetchUnsplash_UsingAsync(keyword) {
  if (!keyword) return;

  const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(keyword)}&per_page=8&client_id=${accessKey}`;
  const response = await fetch(url);
  const data = await response.json();
  processResponse(data.results);
}

function processResponse(images) {
  for (let img of images) {
    let imgElement = document.createElement("img");
    imgElement.src = img.urls.small;
    imgElement.alt = img.alt_description || "Unsplash Image";
    searchResults.appendChild(imgElement);
  }
}
