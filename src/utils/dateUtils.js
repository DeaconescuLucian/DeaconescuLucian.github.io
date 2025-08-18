export function formatDate(value, language, withoutTime) {
  const dateObj = new Date(value);
  const locale = language === "ro" ? "ro-RO" : "en-GB";
  const datePart = dateObj.toLocaleDateString(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const timePart = dateObj.toLocaleTimeString(locale, {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  return `${datePart} ${withoutTime ? "" : timePart}`;
}

export function convertToUtc(value) {
  return value+"Z";
}