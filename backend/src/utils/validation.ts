export const isNonEmptyString = (val: any) =>
  typeof val === "string" && val.trim() !== "";

export const isValidUrl = (val: string) => {
  try {
    new URL(val);
    return true;
  } catch {
    return false;
  }
};
