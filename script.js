const sections = Array.from(document.querySelectorAll("main section"));
const navigationLinks = Array.from(document.querySelectorAll('nav a[href^="#"]'));
const defaultSection = "now";

// Keep old shared links and section bookmarks working.
const url = new URL(location.href);
const language = url.searchParams.get("lang");
if (language === "ko" || language === "en") {
  url.pathname = language === "ko" ? "/ko/" : "/";
  url.searchParams.delete("lang");
  location.replace(url);
}
document.querySelectorAll(".language-switcher a").forEach(link => {
  function syncSection() { link.hash = location.hash; }
  syncSection();
  window.addEventListener("hashchange", syncSection);
});

function showSection(sectionId) {
  const targetId = sections.some((section) => section.id === sectionId)
    ? sectionId
    : defaultSection;

  sections.forEach((section) => {
    section.classList.toggle("is-active", section.id === targetId);
  });

  navigationLinks.forEach((link) => {
    const isCurrent = link.hash === "#" + targetId;
    if (isCurrent) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

showSection(window.location.hash.slice(1) || defaultSection);

window.addEventListener("hashchange", () => {
  showSection(window.location.hash.slice(1) || defaultSection);
});
