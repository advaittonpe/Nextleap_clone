const supportedRegions = new Set(["uk", "in", "us", "au"]);

export function getContactPath(): string {
  const region = window.location.pathname.split("/")[1]?.toLowerCase();
  const selectedRegion = region && supportedRegions.has(region) ? region : "in";

  return `/${selectedRegion}/contact-us`;
}
