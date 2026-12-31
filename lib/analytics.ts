export function canMeasure(id: string, origin: string) {
  return /^G-[A-Z0-9]+$/.test(id) &&
    ["https://garnetghosttown.org", "https://www.garnetghosttown.org"].includes(origin);
}

export function visitorEvent(url: URL, origin: string) {
  if (url.protocol === "tel:") return "phone_click";
  if (url.protocol === "mailto:") return "email_click";
  if (url.origin === "https://www.google.com" && url.pathname.startsWith("/maps/dir/")) return "directions_click";
  if (url.origin === "https://www.recreation.gov") {
    if (url.pathname === "/activitypass/AP23157") return "day_pass_click";
    if (url.pathname === "/camping/campgrounds/10388435") return "cabin_booking_click";
  }
  if (url.origin !== origin) return;
  switch (url.pathname) {
    case "/downloads/membership-application.pdf": return "membership_form_click";
    case "/downloads/garnet-walking-tour.pdf": return "walking_tour_click";
    case "/downloads/garnet-winter-trail-map.pdf": return "winter_map_click";
    case "/downloads/Updated_GPA-Transportation-Grant-Form.docx":
    case "/downloads/Updated_GPA-Transportation-Grant-Form.pdf": return "transport_grant_click";
    case "/downloads/License-plate-grant-application-2024.pdf": return "plate_grant_click";
  }
}
