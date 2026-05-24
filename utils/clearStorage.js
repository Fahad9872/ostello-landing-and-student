export const clearOldStorage = () => {
  const lastClearTime = localStorage.getItem("lastClearTime");
  const now = Date.now();

  if (
    !lastClearTime ||
    now - parseInt(lastClearTime, 10) > 7 * 24 * 60 * 60 * 1000
  ) {
    localStorage.clear();
    localStorage.setItem("lastClearTime", now.toString());
  }
};
