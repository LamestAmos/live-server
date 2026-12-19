// Injected by live server
const serverURL = new URL(window.location.href);
serverURL.searchParams.set("update", "true");

function updateIntervalFn() {
  const intervalID = setInterval(async () => {
    try {
      const data = await getUpdateFromServer();
      if (data == null) {
        const pong = await pingServer();
        if (!pong) {
          clearInterval(intervalID);
          return;
        }
      }
      if (sessionStorage.getItem("hash") === data) return;
      const initialLoad = sessionStorage.getItem("hash") == null;
      sessionStorage.setItem("hash", data);
      if (!initialLoad) window.location.reload();
    } catch {
      if (!(await pingServer())) {
        clearInterval(intervalID);
      }
    }
  }, 500);
}

async function getUpdateFromServer() {
  try {
    const response = await fetch(serverURL).catch(() => {});
    if (response == null) {
      return null;
    }
    if (!response.ok) {
      console.log("Server may have shut down");
      return null;
    }
    const data = await response.text();
    return data;
  } catch {
    // console.error(err);
    return null;
  }
}

function pingServer(maxTries = 10) {
  return new Promise((resolve) => {
    const intervalID = setInterval(async () => {
      if (maxTries <= 0) {
        clearInterval(intervalID);
        return resolve(false);
      }
      const response = await fetch(serverURL).catch(() => {
        maxTries--;
      });
      if (response == null) {
        return;
      }
      if (response.ok) {
        clearInterval(intervalID);
        resolve(true);
      }
      maxTries--;
    }, 1000);
  });
}

updateIntervalFn();
