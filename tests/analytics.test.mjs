import test from "node:test";
import assert from "node:assert/strict";
import { canMeasure, visitorEvent } from "../lib/analytics.ts";

const site = "https://garnetghosttown.org";
test("only configured Garnet production origins can load analytics", () => {
  assert.ok(canMeasure("G-TEST123", site));
  assert.ok(!canMeasure("", site));
  for (const origin of ["https://preview.vercel.app", "https://cms.garnetghosttown.org", "http://localhost:3000"]) {
    assert.ok(!canMeasure("G-TEST123", origin));
  }
});
test("visitor events use fixed names without contact details or query strings", () => {
  for (const [href, expected] of [
    ["mailto:test@example.org", "email_click"],
    ["tel:1234", "phone_click"],
    ["https://www.google.com/maps/dir/?api=1", "directions_click"],
    ["https://www.recreation.gov/activitypass/AP23157", "day_pass_click"],
    ["https://www.recreation.gov/camping/campgrounds/10388435", "cabin_booking_click"],
    ["/downloads/garnet-walking-tour.pdf", "walking_tour_click"],
    ["/downloads/garnet-winter-trail-map.pdf", "winter_map_click"],
    ["/downloads/membership-application.pdf?ref=private", "membership_form_click"],
    ["/downloads/Updated_GPA-Transportation-Grant-Form.docx", "transport_grant_click"],
    ["/downloads/License-plate-grant-application-2024.pdf", "plate_grant_click"],
    ["https://example.org/downloads/membership-application.pdf", undefined],
    ["/updates", undefined],
  ]) assert.equal(visitorEvent(new URL(href, site), site), expected);
});
