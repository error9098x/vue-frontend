// Vulnerability 3: Insecure cookie handling
export function setCookie(name, value) {
  document.cookie = `${name}=${value}; path=/`;
}

export function getCookie(name) {
  const cookies = document.cookie.split(';');
  for (let cookie of cookies) {
    const [key, val] = cookie.trim().split('=');
    if (key === name) return val;
  }
  return null;
}
