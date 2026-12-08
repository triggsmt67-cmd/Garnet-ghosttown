import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Passes and Payment",
  description: "Garnet admission, paying ahead or on arrival, federal passes, and Garnet Preservation Association membership.",
  alternates: { canonical: "/passes-and-payment" },
};

const membershipOptions = [
  ["Individual", "$20", "per year"],
  ["Family", "$30", "per year"],
  ["Sponsor", "$50", "per year"],
  ["Benefactor", "$100", "per year"],
  ["Lifetime", "$500", "one-time membership"],
];
const linkStyle = "font-semibold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#80512f]";

export default function PassesAndPaymentPage() {
  return (
    <main id="main-content" className="bg-[#f2eee4] text-[#24352b]">
      <header className="bg-[#80512f] px-5 pt-44 pb-14 text-white md:px-10 md:pt-48 md:pb-20">
        <div className="mx-auto max-w-[82rem]">
          <Link href="/visit" className="text-sm font-semibold underline underline-offset-4">Plan Your Visit</Link>
          <h1 className="display-type mt-7 text-5xl leading-[.98] tracking-[-.035em] md:text-7xl">Passes and Payment</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/90">Choose how to pay for your visit, check an existing pass, or support Garnet through membership.</p>
          <nav aria-label="Pass and payment options" className="mt-8 flex flex-wrap gap-x-7 gap-y-4 text-sm font-semibold">
            <a href="#day-passes" className="underline underline-offset-4">Day passes</a>
            <a href="#existing-passes" className="underline underline-offset-4">Federal passes</a>
            <a href="#membership" className="underline underline-offset-4">GPA membership</a>
          </nav>
        </div>
      </header>

      <section id="day-passes" className="scroll-mt-36 px-5 py-14 md:px-10 md:py-20">
        <div className="mx-auto max-w-[82rem]">
          <h2 className="display-type text-4xl md:text-5xl">Admission to Garnet</h2>
          <p className="mt-6 text-xl leading-8"><strong>$10 per visitor age 16 and older.</strong> Children under 16 enter free.</p>
          <p className="mt-4 max-w-3xl leading-8">All money generated at Garnet Ghost Town stays at Garnet to support Garnet-related expenses, restoration, and education projects.</p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <article className="border border-[#24352b]/20 bg-white p-6 md:p-9">
              <h3 className="display-type text-3xl">Pay ahead</h3>
              <p className="mt-5 leading-8">Buy a day-use pass through Recreation.gov for the date of your visit. Each day pass covers one adult. Follow Recreation.gov’s instructions for showing your pass, and save the confirmation before leaving cell service.</p>
              <p className="mt-4 leading-8">Recreation.gov currently instructs visitors purchasing on site to write the confirmation number on the provided envelope and display it on the vehicle dashboard. Follow the current pass instructions and posted signs.</p>
              <a href="https://www.recreation.gov/activitypass/AP23157" className={`mt-6 inline-block ${linkStyle}`}>Day passes at Recreation.gov ↗</a>
            </article>
            <article className="border border-[#24352b]/20 bg-white p-6 md:p-9">
              <h3 className="display-type text-3xl">Pay on arrival</h3>
              <p className="mt-5 leading-8">The payment kiosk in the Garnet Ghost Town parking lot accepts credit and debit cards. You can also pay with cash or check using a recreation fee envelope. Follow the posted payment instructions when you arrive.</p>
              <p className="mt-4 leading-8">Check BLM’s visitor page before your trip for current payment and access information.</p>
              <a href="https://www.blm.gov/visit/garnet-ghost-town#fees" className={`mt-6 inline-block ${linkStyle}`}>Official BLM fee information ↗</a>
            </article>
          </div>
          <p className="mt-7 max-w-3xl leading-7">A day pass does not reserve a parking space. Winter cabin reservations are separate: <Link href="/cabin-rentals" className={linkStyle}>see cabin rentals</Link>.</p>
        </div>
      </section>

      <section id="existing-passes" className="scroll-mt-36 bg-[#e9e1d1] px-5 py-14 md:px-10 md:py-20">
        <div className="mx-auto max-w-[82rem]">
          <h2 className="display-type text-4xl md:text-5xl">Already have a federal pass?</h2>
          <p className="mt-6 max-w-3xl leading-8">America the Beautiful passes cover Garnet’s standard entrance fee for the passholder and up to three additional adults. This includes Annual, Senior, Access, and Military passes. Bring your pass and follow BLM’s instructions for its use.</p>
          <p className="mt-5 max-w-3xl leading-8">GPA membership is a separate program. Its member admission benefit is described below; the federal passholder-plus-three rule does not describe GPA membership coverage.</p>
          <a href="https://www.blm.gov/visit/garnet-ghost-town#fees" className={`mt-6 inline-block ${linkStyle}`}>Check BLM’s accepted-pass guidance ↗</a>
        </div>
      </section>

      <section id="membership" className="scroll-mt-36 px-5 py-14 md:px-10 md:py-20">
        <div className="mx-auto grid max-w-[82rem] gap-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="display-type text-4xl md:text-5xl">GPA membership</h2>
            <p className="mt-6 leading-8">Garnet Preservation Association members receive free admission on their visits to Garnet. Annual memberships cover a full year; lifetime membership is a one-time option. Display a copy of your membership card on your dashboard for the rangers to see.</p>
            <p className="mt-5 leading-8">Membership also includes a quarterly newsletter and 10% off items sold at the Visitor Center. Your membership supports preservation, interpretation, and stabilization at Garnet.</p>
            <Link href="/preserve#membership" className={`mt-6 inline-block ${linkStyle}`}>More ways to support Garnet →</Link>
          </div>
          <div>
            <table className="w-full border-collapse text-left">
              <caption className="mb-4 text-left text-lg font-semibold">Membership options</caption>
              <thead><tr className="border-b border-[#24352b]/25"><th scope="col" className="py-3 pr-4">Level</th><th scope="col" className="py-3">Cost</th></tr></thead>
              <tbody>{membershipOptions.map(([name, price, term]) => <tr key={name} className="border-b border-[#24352b]/15"><th scope="row" className="py-4 pr-4 font-semibold">{name}</th><td className="py-4">{price}<span className="block text-sm text-[#625b50]">{term}</span></td></tr>)}</tbody>
            </table>
            <h3 className="display-type mt-9 text-3xl">Join by mail</h3>
            <p className="mt-4 leading-8">Use the mail-in application linked on GPA’s membership page and follow the form’s instructions.</p>
            <a href="https://www.garnetghosttown.org/membership.php" className={`mt-5 inline-block ${linkStyle}`}>GPA membership page and mail-in application ↗</a>
            <address className="mt-5 not-italic leading-7">Garnet Preservation Association, Inc.<br />PO Box 18295<br />Missoula, MT 59808</address>
          </div>
        </div>
      </section>
    </main>
  );
}
