export function validateBook(data) {
  const errors = {};
  if (!data.title || !data.title.trim()) {
    errors.title = "Назва обов'язкова";
  }
  return errors;
}
