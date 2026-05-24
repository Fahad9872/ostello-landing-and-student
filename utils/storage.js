export const setLocalStorageItem = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    if (e.name === "QuotaExceededError") {
      console.error("LocalStorage limit exceeded");
      localStorage.clear(); // Clear data if needed
    }
  }
};

export const getLocalStorageItem = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch (e) {
    console.error("Error reading from LocalStorage", e);
    return null;
  }
};
