const token = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0eXBlIjoibWFjaGluZTJtYWNoaW5lIiwiZGJpZCI6InNhbW9zYS0yNmIxZWQ0OS1kZWFjLTRlMjgtOTgwNi00Y2ViZTE2YWEwMzNfNSIsImRhdGUiOjE3OTc1NDk0MTAsImRvbWFpbiI6InNhbW9zYSIsImFwcE5hbWUiOiJTYW1vc2EiLCJpYXQiOjE3OTc1NDk0MTB9.pgQ0an1l59GHkKuG33LUzx2kuPUG5RuJ-kj1Ove0aq8`;

const repositoryName = "samosa";

import * as prismic from "@prismicio/client";
// import { htmlAsRichText } from "@prismicio/migrate";

const refundData = {
  title: "Refund Policy",
  policies: [
    {
      title: "🔁 Returns Policy",
      text: `We hope you love your SAMOSA, but if something’s not quite right,
          we’re here to help.`,
    },
    {
      title: "💔 Damaged or Incorrect Items",
      text: `If your order arrives damaged or you received the wrong item, please
          email us within 14 days of delivery at hello@playsamosa.com with:
          <li class="ml-6 mt-2">Your order number</li>
          <li class="ml-6 mb-2">A photo of the issue</li>
          Given appropriate proof is provided, we’ll sort it out ASAP with a
          replacement or refund.`,
    },
    {
      title: "🔄 Returns & Refunds",
      text: `You may request a refund within 14 days of receiving your goods. To do
          this:
          <li class="ml-6 mt-2">
            Only orders that are unused and in re-sellable condition will be
            eligible for return (shrink wrap in tact).
          </li>
          <li class="ml-6">
            Please email us at hello@playsamosa.com with your order number and
            refund request.
          </li>
          <li class="ml-6">
            You’ll need to return the item in its original, re-sellable
            condition (shrink wrap in tact) within 14 days of notifying us.
          </li>
          <li class="ml-6 mb-2">
            You are responsible for the return shipping costs.
          </li>
          Once we receive the item, we’ll issue your refund within 14 days.`,
    },
    {
      title: "📩 Contact Us",
      text: `Got a question or concern? Email us at <a href="mailto:hello@playsamosa.com" class="underline">
            hello@playsamosa.com
          </a>
          , and we’ll get back to you within 5 business days.`,
    },
  ],
};

const shippingData = {
  title: "Shipping Policy",
  policies: [
    {
      title: "🚚 Shipping Policy",
      text: `Thank you for supporting SAMOSA!
          <br />
          <br />
          We’re a small, independent team bringing a spicy twist to desi game
          nights everywhere, and we’re so excited to send your order your way.`,
    },
    {
      title: "📦 Order Processing & Tracking",
      text: `All orders are carefully packed and prepared for dispatch.
          <br />
          <br />
          We’ll keep you updated by email with shipping timelines and tracking
          info once your order is on the move, so you can follow its journey to
          your doorstep.`,
    },
    {
      title: "💌 Delivery Times",
      text: `As indicated at Checkout and on Order Confirmation.
          <br />
          <br />
          Please note: Delivery times may vary during busy seasons or due to
          carrier delays.`,
    },
    {
      title: "🛳️ International Shipping - Customs, Duties & Taxes",
      text: `Orders shipped outside the United Kingdom and United States may be
          subject to import duties, taxes, and fees that are applied by the
          destination country’s customs authorities. These charges are not
          included in the product price or shipping cost at checkout.
          <br />
          <br />
          As the recipient, you are responsible for paying any such customs
          duties, import taxes, or handling fees that may be applicable once the
          package arrives in your country. We have no control over these
          charges, and we cannot predict their amount or reimburse them.
          <br />
          <br />
          If you refuse to pay customs charges and the parcel is returned to us,
          we can issue a refund for the product cost once it arrives back in our
          warehouse, but shipping costs are non-refundable.`,
    },
  ],
};

const tosData = {
  title: "Terms of Service",
  intro: `Welcome to SAMOSA! These Terms and Conditions ("Terms") govern your
          use of our website (www.playsamosa.com) and any purchases you make
          through it.
          <br />
          <br />
          By accessing our site or placing an order, you agree to be bound by
          these Terms. If you do not agree, please do not use our website.`,
  policies: [
    {
      title: "1. Who We Are",
      text: `SAMOSA is an independent brand offering a unique strategy board game
          designed for fun and friendly competition. All content on this site is
          owned by us unless otherwise stated.`,
    },
    {
      title: "2. Products & Availability",
      text: `We do our best to keep product descriptions accurate and up to date.
          However:
          <li class="ml-6 mt-2">
            We reserve the right to change or discontinue any product at any
            time without notice.
          </li>
          <li class="ml-6 mt-2">
            All prices listed include applicable taxes unless stated otherwise.
          </li>`,
    },
    {
      title: "3. Orders & Payments",
      text: `When you place an order:
          <li class="ml-6 mt-2">
            You agree to provide accurate, complete, and current information.
          </li>
          <li class="ml-6 mt-2">
            Payments are processed securely through our third-party providers
            (e.g. Stripe, PayPal).
          </li>
          <li class="ml-6 mt-2">
            We reserve the right to refuse or cancel orders at our discretion
            (e.g. for suspected fraud or incorrect pricing).
          </li>`,
    },
    {
      title: "4. Shipping & Delivery",
      text: `We aim to dispatch all orders within 3 business days. Shipping times
          vary depending on your location. Delivery delays due to customs,
          holidays, or carrier issues are outside of our control.
          <br />
          <br />
          More info is available on our Shipping & Returns page.`,
    },
    {
      title: "5. Returns & Refunds",
      text: `If you're not satisfied with your order, you may be eligible for a
          return or refund under our Returns Policy.
          <br />
          Please refer to our full Returns Policy for details.`,
    },
    {
      title: "6. Intellectual Property",
      text: `All content on this site, including the game name, logo,
          illustrations, and text, is the intellectual property of SAMOSA. You
          may not copy, distribute, or use our content without permission.`,
    },
    {
      title: "7. Limitation of Liability",
      text: `To the fullest extent permitted by applicable law:
          <li class="ml-6 mt-2">
            SAMOSA is not liable for any indirect, incidental, or consequential
            damages.
          </li>
          <li class="ml-6 mt-2">
            Our total liability for any claim shall not exceed the amount paid
            for the product in question.
          </li>
          SAMOSA is provided “as is” without any warranties of any kind, whether
          express or implied, including but not limited to implied warranties of
          merchantability, fitness for a particular purpose, and
          non-infringement, to the fullest extent permitted by law.`,
    },
    {
      title: "8. User Conduct",
      text: `You agree not to:
          <li class="ml-6 mt-2">
            Use our website for any unlawful purpose
          </li>
          <li class="ml-6 mt-2">
            Interfere with its operation or security
          </li>
          <li class="ml-6 mt-2">
            Try to access secure areas or other users’ data
          </li>`,
    },
    {
      title: "9. Privacy",
      text: `Your use of our site is also governed by our Privacy Policy, which
          outlines how we collect, use, and protect your information.`,
    },
    {
      title: "10. Governing Law",
      text: `If you are a customer located in the United Kingdom, these Terms are
          governed by the laws of England and Wales, without regard to its
          conflict of laws principles.
          <br />
          <br />
          If you are a customer located in the United States, these Terms are
          governed by the laws of the State of Texas, without regard to its
          conflict of law principles.
          <br />
          <br />
          By using the website or placing an order, you agree to submit to the
          exclusive jurisdiction of the courts in the relevant region based on
          your location at the time of purchase.`,
    },
    {
      title: "11. Changes to These Terms",
      text: `We may update these Terms from time to time. Changes will be posted
          here with the updated date. Continued use of the site means you accept
          any updates.`,
    },
    {
      title: "12. Contact Us",
      text: `If you have any questions about these Terms, feel free to contact us
          at: 📧 hello@playsamosa.com`,
    },
  ],
};

const writeClient = prismic.createWriteClient(repositoryName, {
  writeToken: token,
});

const migration = prismic.createMigration();

const documentToUpdate = await writeClient.getSingle("refund_policy");
// console.log(documentToUpdate);
documentToUpdate.data.policies = refundData.policies;
// documentToUpdate.data.intro = tosData.intro;

const document = migration.updateDocument(documentToUpdate);

await writeClient.migrate(migration, {
  reporter: (event) => console.log(event),
});
