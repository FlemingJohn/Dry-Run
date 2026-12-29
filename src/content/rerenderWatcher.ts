let checkIsWaiting = false;

export function watchForRerenders(onPageChanged: () => void) {
  const observer = new MutationObserver(handleMutations);
  observer.observe(document.body, { childList: true, subtree: true });

  function handleMutations() {
    if (checkIsWaiting) {
      return;
    }
    checkIsWaiting = true;
    window.setTimeout(runCheck, 300);
  }

  function runCheck() {
    checkIsWaiting = false;
    onPageChanged();
  }
}
