export function setLanguage(value) {
  localStorage.setItem("language", value);
}

export function getLanguage() {
  return localStorage.getItem("language") || "ro";
}

export function localizedName(path, language) {
  if(path === null)
  {
    return language === "ro" ? `nameRo` : `nameEn`;
  }
  if(typeof path === "string")
  {
    return language === "ro" ? `${path}.nameRo` : `${path}.nameEn`;
  }
  else
  {
    return language === "ro" ? path.nameRo : path.nameEn;
  }
}

export function removeDiacritics(str) {
  return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}
