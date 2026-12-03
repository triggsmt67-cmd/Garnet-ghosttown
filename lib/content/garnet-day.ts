// Temporary public save-the-date while the hosted event calendar is being set up.
export const garnetDay2027 = {
  id: "garnet-day-2027",
  title: "Garnet Day 2027",
  date: "2027-06-12",
  displayDate: "Saturday, June 12, 2027",
  image: {
    url: "/images/garnet-day-gold-panning.webp",
    alt: "Children and adults holding gold pans beside a water trough outside a log building",
    credit: "Photo supplied by Gloria Wahlin.",
  },
  summary: "Join the Garnet Preservation Association and the Bureau of Land Management to celebrate Garnet’s mining history. Hours and activities will be announced closer to the event.",
};

export function garnetDayHasNotEnded(now = new Date()) {
  return now.getTime() < Date.parse("2027-06-13T00:00:00-06:00");
}
