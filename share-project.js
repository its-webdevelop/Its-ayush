(() => {
  const button = document.querySelector(".copy-project");
  if (!button) return;
  const status = document.querySelector(".share-status");
  button.hidden = false;
  button.addEventListener("click", async () => {
    const url = document.querySelector('link[rel="canonical"]')?.href || location.href;
    const copied = await window.studioCopyText(url);
    status.textContent = copied ? "Project link copied." : "Copy this page address from your browser.";
  });
})();
