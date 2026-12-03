export function validateName(value) {
  const namePattern = /^[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ '’-]{1,49}$/;
  return namePattern.test(value.trim());
}

export function validateCategory(value) {
  const categoryPattern = /^[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ '-]*$/;
  return categoryPattern.test(value.trim());
}

export function validateExposition(value) {
  const expositionPattern = /^[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ '-]{1,39}$/;
  return expositionPattern.test(value.trim());
}

export function validateQuantity(value) {
  return /^\d+$/.test(value.trim());
}

export function validatePrice(value) {
  return /^\d+(\.\d{1,2})?$/.test(value.trim());
}

export function validateImageUrl(value) {
  if (value.trim() === "") return true;

  return /^https?:\/\/[^\s]+$/.test(value.trim());
}
