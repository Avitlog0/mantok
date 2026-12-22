// Demo data lives in memory only. A database replaces it in step 3.
const samplePosts = [
  { author: "AnimeCentral", title: "Which anime has the best world-building?",
    body: "Let's talk about the anime worlds you could spend an entire lifetime exploring.",
    tags: "#AnimeDiscussion #WorldBuilding" },
  { author: "MangaCorner", title: "What manga are you currently reading?",
    body: "Share your current favorites and recommend something worth reading!",
    tags: "#Manga #Recommendations" },
  { author: "FandomTalk", title: "Who is your all-time favorite anime character?",
    body: "It can be a hero, villain, or someone underrated. Tell us why!",
    tags: "#AnimeFans #FavoriteCharacters" }
];

// textContent keeps anything users type from running as code.
function make(tag, text, className) {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  if (className) element.className = className;
  return element;
}

function createPost(post) {
  const card = make("article", "", "card");
  card.append(make("small", post.author), make("h3", post.title), make("p", post.body));
  if (post.tags) card.append(make("p", post.tags, "tags"));

  const actions = make("div", "", "actions");
  const [up, down, like, comment] = ["▲ Upvote", "▼ Downvote", "♡ Like", "Comment"].map((label) => {
    const button = make("button", label);
    button.type = "button";
    if (label !== "Comment") button.setAttribute("aria-pressed", "false");
    actions.append(button);
    return button;
  });

  const toggle = (button) => {
    const on = button.getAttribute("aria-pressed") !== "true";
    button.setAttribute("aria-pressed", String(on));
    return on;
  };
  // A person can upvote or downvote, not both.
  up.onclick = () => { if (toggle(up)) down.setAttribute("aria-pressed", "false"); };
  down.onclick = () => { if (toggle(down)) up.setAttribute("aria-pressed", "false"); };
  like.onclick = () => toggle(like);

  const comments = make("div", "", "comments");
  comments.hidden = true;
  const list = make("div");
  const form = make("form", "", "row");
  const input = make("input");
  input.placeholder = "Write a comment";
  input.setAttribute("aria-label", "Write a comment");
  input.maxLength = 300;
  form.append(input, make("button", "Reply", "button"));
  comments.append(list, form);

  comment.onclick = () => {
    comments.hidden = !comments.hidden;
    if (!comments.hidden) input.focus();
  };
  form.onsubmit = (event) => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    list.append(make("p", "You: " + text));
    input.value = "";
  };

  card.append(actions, comments);
  return card;
}

const feed = document.getElementById("feed");
const discussions = document.getElementById("discussion-list");
samplePosts.forEach((post) => {
  feed.append(createPost(post));
  discussions.append(createPost(post));
});

document.getElementById("composer").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = document.getElementById("post-input");
  const body = input.value.trim();
  if (!body) return;
  feed.prepend(createPost({ author: "You, just now", title: "New community post", body }));
  input.value = "";
});

// Show one section at a time, based on the address (#videos, #explore...).
function showView() {
  const views = [...document.querySelectorAll(".view")];
  const current = views.find((view) => "#" + view.id === location.hash) || views[0];
  views.forEach((view) => { view.hidden = view !== current; });
  document.querySelectorAll(".sidebar a").forEach((link) => {
    link.classList.toggle("active", link.hash === "#" + current.id);
  });
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", showView);
showView();
