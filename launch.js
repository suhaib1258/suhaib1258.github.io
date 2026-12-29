// Home-screen launches have no reload toolbar. Leave profile data intact
// if the entry module did not load or storage is still opening.
setTimeout(() => {
  const retry = document.getElementById('launchRetry')
  if (retry) retry.hidden = false
}, 12000)
