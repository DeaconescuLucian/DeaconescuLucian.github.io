export const getQueryFilters = (filters) => {
  var queryFilters = filters.map((f) => {
    switch (f.type) {
      case "list":
        return `${f.id.replaceAll(".", "/")} in (${f.value.join(",")})`;
      case "text":
        return `contains(${f.id.replaceAll(".", "/")}, '${f.value}')`;
      case "date":
        const field = f.id.replaceAll(".", "/");
        const conditions = [];

        if (f.value.minValue) {
          conditions.push(
            `${field} ge date(${f.value.minValue.toISOString()})`
          );
        }

        if (f.value.maxValue) {
          conditions.push(
            `${field} le date(${f.value.maxValue.toISOString()})`
          );
        }

        return conditions.join(" and ");
      case "number":
        const field1 = f.id.replaceAll(".", "/");
        const conditions1 = [];

        if (f.value.minValue != null) {
          conditions1.push(`${field1} ge ${f.value.minValue}`);
        }

        if (f.value.maxValue != null) {
          conditions1.push(`${field1} le ${f.value.maxValue}`);
        }

        return conditions1.join(" and ");
      default:
        return "";
    }
  });

  var queryFilter = queryFilters.join(" and ");

  return queryFilter;
};

export const getQuerySorting = (orderBy) => {
  return orderBy
    .map((o) => {
      return `${o.id.replaceAll(".", "/")} ${o.order}`;
    })
    .join(",");
};
