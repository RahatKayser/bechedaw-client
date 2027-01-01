export const metadata = { title: "Terms" };
const TERMS = [
  ["Accounts", "Give accurate information and keep your password private. Accounts used for fraud can be banned."],
  ["Listings", "Describe the true condition of each item. Stolen, counterfeit or illegal goods are not allowed."],
  ["Payments", "Payments are processed by Stripe. An order is confirmed only after server verification."],
  ["Refunds", "Buyers may request a refund on a paid order. An admin reviews each request."],
  ["Reviews", "One review is allowed per delivered order. Abusive reviews are removed."],
];
export default function Terms() {
  return (
    <div className="wrap max-w-3xl space-y-6 py-12">
      <h1 className="text-4xl font-bold">Terms of use</h1>
      {TERMS.map(([t, text]) => <section key={t}><h2 className="text-xl font-bold">{t}</h2><p>{text}</p></section>)}
    </div>
  );
}
