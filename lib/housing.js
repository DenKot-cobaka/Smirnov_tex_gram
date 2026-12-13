export const uuid = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

export function housingInput(input) {
  const title = typeof input?.title === 'string' ? input.title.trim() : '';
  const district = typeof input?.district === 'string' ? input.district.trim() : '';
  const { rent, commute } = input ?? {};
  if (!title || title.length > 80 || !district || district.length > 60 ||
      !Number.isInteger(rent) || rent < 1 || rent > 10_000_000 ||
      !Number.isInteger(commute) || commute < 0 || commute > 300) return null;
  return { title, district, rent, commute };
}

export function modelResult(text, options) {
  let value;
  try { value = JSON.parse(text); } catch { return null; }
  if (!value || typeof value.reason !== 'string' || !value.reason.trim() || value.reason.length > 450) return null;
  if (value.id !== null && !options.some(option => option.id === value.id)) return null;
  return { id: value.id, reason: value.reason.trim() };
}
