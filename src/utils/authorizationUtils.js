export function storeAuthToken(value) {
  localStorage.setItem('at', value);
}

export function storeUserInfo(user) {
  localStorage.setItem('user', JSON.stringify(user));
}

export function getAuthToken() {
  return localStorage.getItem('at');
}

export function getUserInfo() {
  const userInfo = localStorage.getItem('user');
  if(userInfo)
    return JSON.parse(userInfo)
  return null;
}

export function clearStorage() {
  localStorage.removeItem('user')
  localStorage.removeItem('at')
}
