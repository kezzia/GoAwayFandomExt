function removeFandomResults() {
  const links = document.querySelectorAll('a[href*="fandom.com"]');

  links.forEach((link) => {
    // Target standard search result blocks, site links, and video/forum cards
    const container = link.parentElement;

    if (container && container.style.display !== 'none') {
      container.style.display = 'none';
    }
  });
}

// Run immediately on load
removeFandomResults();

// Watch for dynamically loaded results (infinite scroll, AI Overview expansion, etc.)
const observer = new MutationObserver(() => {
  removeFandomResults();
});

observer.observe(document.body, {
  childList: true,
  subtree: true
});
