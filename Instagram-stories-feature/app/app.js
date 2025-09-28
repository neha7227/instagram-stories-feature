const storiesBar = document.getElementById("storiesBar");
const storyViewer = document.getElementById("storyViewer");
const storyImage = document.getElementById("storyImage");
const loader = document.getElementById("loader");
const progressBarsContainer = document.getElementById("progressBarsContainer");
const prevStoryBtn = document.getElementById("prevStory");
const nextStoryBtn = document.getElementById("nextStory");
const closeStoryBtn = document.getElementById("closeStory");

let currentUserIndex = 0;
let currentStoryIndex = 0;
let timer = null;
let users = [];

// Fetch users data
async function loadStories() {
  try {
    const res = await fetch("data/stories.json");
    const data = await res.json();
    users = data.users;
    renderThumbnails();
  } catch (err) {
    console.error("Error loading stories:", err);
  }
}

// Render story thumbnails
function renderThumbnails() {
  users.forEach((user, index) => {
    const img = document.createElement("img");
    img.src = user.profilePic;
    img.className = "story-thumbnail";
    img.title = user.name;
    img.addEventListener("click", () => openUserStories(index));
    storiesBar.appendChild(img);
  });
}

// Open first story of user
function openUserStories(userIndex) {
  currentUserIndex = userIndex;
  currentStoryIndex = 0;
  storyViewer.classList.remove("hidden");
  showStory();
}

// Show current story
function showStory() {
  const user = users[currentUserIndex];
  const story = user.stories[currentStoryIndex];

  loader.classList.remove("hidden");
  storyImage.style.display = "none";
  clearTimeout(timer);

  // Create progress bars for current user
  createProgressBars(user);
  updateProgressBars();

  const img = new Image();
  img.src = story.url;
  img.onload = () => {
    loader.classList.add("hidden");
    storyImage.src = img.src;
    storyImage.style.display = "block";
    startProgress();
  };
}

// Create multiple progress bars for current user's stories
function createProgressBars(user) {
  progressBarsContainer.innerHTML = "";
  user.stories.forEach(() => {
    const segment = document.createElement("div");
    segment.className = "progress-segment";
    const fill = document.createElement("div");
    fill.className = "fill";
    segment.appendChild(fill);
    progressBarsContainer.appendChild(segment);
  });
}

// Fill previous segments
function updateProgressBars() {
  const segments = document.querySelectorAll(".progress-segment .fill");
  segments.forEach((fill, idx) => {
    if (idx < currentStoryIndex) fill.style.width = "100%";
    else fill.style.width = "0%";
    fill.style.transition = "none";
  });
}

function startProgress() {
  const segments = document.querySelectorAll(".progress-segment .fill");
  const currentFill = segments[currentStoryIndex];
  void currentFill.offsetWidth;
  currentFill.style.transition = "width 5s linear";
  currentFill.style.width = "100%";
  timer = setTimeout(goNext, 5000);
}

// Next story
function goNext() {
  const user = users[currentUserIndex];
  if (currentStoryIndex < user.stories.length - 1) {
    currentStoryIndex++;
    showStory();
  } else {
    // Move to next user
    currentUserIndex++;
    currentStoryIndex = 0;
    if (currentUserIndex < users.length) showStory();
    else closeViewer();
  }
}

// Previous story
function goPrev() {
  if (currentStoryIndex > 0) {
    currentStoryIndex--;
    showStory();
  }
}

// Close viewer
function closeViewer() {
  clearTimeout(timer);
  storyViewer.classList.add("hidden");
}

//close story button
function closeViewer() {
  clearTimeout(timer);
  storyViewer.classList.add("hidden");
}

closeStoryBtn.addEventListener("click",closeViewer);
prevStoryBtn.addEventListener("click", goPrev);
nextStoryBtn.addEventListener("click", goNext);

window.addEventListener("load", loadStories);
