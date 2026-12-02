// Injected by live server
const intervalID = setInterval(async () => {
  try {
    const response = await fetch(`${window.location.href}?update=true`);
    if (!response.ok) {
      clearInterval(intervalID);
      console.log("Server may have shut down");
      return;
    }
    const data = JSON.parse(await response.json());
    if (data === false) return;
    window.location.reload();
  } catch (err) {
    console.error(err);
    clearInterval(intervalID);
  }
}, 2000);
