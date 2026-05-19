import { useMemo, useState } from "react";

const PACKS = {
  pack15: {
    id: "pack15",
    title: "Pack Découverte",
    subtitle: "2 fournisseurs 1.1",
    price: "15€",
    quantity: 2,
    stripeUrl: "https://buy.stripe.com/REMPLACE_PAR_TON_LIEN_15",
    revolutUrl: "https://revolut.me/REMPLACE_PAR_TON_REVOLUT",
  },
  pack30: {
    id: "pack30",
    title: "Pack Complet",
    subtitle: "5 fournisseurs 1.1",
    price: "30€",
    quantity: 5,
    stripeUrl: "https://buy.stripe.com/REMPLACE_PAR_TON_LIEN_30",
    revolutUrl: "https://revolut.me/REMPLACE_PAR_TON_REVOLUT",
  },
};

const FOURNISSEURS = [
  {
    name: "Fournisseur 1",
    whatsapp: "+86 177 5959 2189",
    phone: "+86 177 5959 2189",
    info: "Contact fournisseur 1.1",
  },
  {
    name: "Fournisseur 2",
    whatsapp: "+86 152 6093 1854",
    phone: "+86 152 6093 1854",
    info: "Contact fournisseur 1.1",
  },
  {
    name: "Fournisseur 3",
    whatsapp: "+86 187 5003 0911",
    phone: "+86 187 5003 0911",
    info: "Contact fournisseur 1.1",
  },
  {
    name: "Fournisseur 4",
    whatsapp: "+86 133 3366 7077",
    phone: "+86 133 3366 7077",
    info: "Contact fournisseur 1.1",
  },
  {
    name: "Fournisseur 5",
    whatsapp: "+86 187 7912 5001",
    phone: "+86 187 7912 5001",
    info: "Contact fournisseur 1.1",
  },
];

function testPackAccess() {
  console.assert(PACKS.pack15.quantity === 2, "Pack 15 doit donner 2 fournisseurs");
  console.assert(PACKS.pack30.quantity === 5, "Pack 30 doit donner 5 fournisseurs");
  console.assert(FOURNISSEURS.slice(0, PACKS.pack15.quantity).length === 2, "Pack 15 affiche 2 contacts");
  console.assert(FOURNISSEURS.slice(0, PACKS.pack30.quantity).length === 5, "Pack 30 affiche 5 contacts");
}

testPackAccess();

export default function Fourniseur11Site() {
  const [page, setPage] = useState("home");
  const [paidPack, setPaidPack] = useState(null);
  const [selectedPack, setSelectedPack] = useState(null);

  const contacts = useMemo(() => {
    if (!paidPack) return [];
    return FOURNISSEURS.slice(0, paidPack.quantity);
  }, [paidPack]);

  function openCheckout(pack) {
    setSelectedPack(pack);
    setPage("checkout");
  }

  function simulatePaymentValidated(method) {
    // APERÇU CANVAS : paiement simulé.
    // EN PRODUCTION : Stripe/Revolut valide le paiement, puis redirige automatiquement vers /success.
    setPaidPack({ ...selectedPack, method });
    setPage("success");
  }

  if (page === "checkout") {
    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center p-8">
        <div className="max-w-xl w-full bg-zinc-900 border border-yellow-400 rounded-3xl p-8 shadow-2xl">
          <button onClick={() => setPage("home")} className="text-gray-400 mb-6">← Retour</button>

          <h1 className="text-3xl font-black text-yellow-400 mb-2">Paiement sécurisé</h1>
          <p className="text-gray-300 mb-6">
            {selectedPack?.title} — {selectedPack?.price}. Les fonds arrivent directement sur ton compte Stripe ou Revolut connecté.
          </p>

          <div className="bg-black border border-zinc-700 rounded-2xl p-5 mb-5">
            <p className="text-sm text-gray-400 mb-3">Carte bancaire</p>
            <div className="bg-zinc-800 rounded-xl p-4 mb-3 text-gray-400">Numéro de carte •••• •••• •••• ••••</div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-zinc-800 rounded-xl p-4 text-gray-400">MM / AA</div>
              <div className="bg-zinc-800 rounded-xl p-4 text-gray-400">CVC</div>
            </div>
            <p className="text-xs text-gray-500 mt-3">
              Aperçu visuel seulement. En vrai, les champs sont fournis par Stripe Checkout/Stripe Elements, pas stockés sur ton site.
            </p>
          </div>

          <button
            onClick={() => simulatePaymentValidated("Visa / Apple Pay")}
            className="w-full bg-yellow-400 text-black py-4 rounded-xl font-bold hover:scale-105 transition mb-3"
          >
            Payer par Visa / Mastercard / Apple Pay
          </button>

          <button
            onClick={() => simulatePaymentValidated("Revolut")}
            className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:scale-105 transition"
          >
            Payer par Revolut
          </button>

          <div className="mt-6 text-xs text-gray-500 leading-5">
            Pour le vrai site : connecte ton compte Stripe avec ton IBAN. Stripe encaisse Visa, Mastercard et Apple Pay, puis verse l’argent sur ton compte bancaire. Pour Revolut, utilise Revolut Business / Revolut Pay ou un lien de paiement Revolut.
          </div>
        </div>
      </main>
    );
  }

  if (page === "success") {
    return (
      <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-8">
        <div className="max-w-xl w-full bg-zinc-900 border border-green-500 rounded-3xl p-8 text-center shadow-2xl">
          <div className="text-5xl mb-4">✅</div>
          <h1 className="text-4xl font-bold text-green-400 mb-4">Paiement confirmé</h1>
          <p className="text-gray-300 mb-6">
            Ton {paidPack?.title} est validé. Les numéros sont débloqués automatiquement.
          </p>

          <button
            onClick={() => setPage("access")}
            className="w-full bg-yellow-400 text-black py-4 rounded-xl font-bold hover:scale-105 transition"
          >
            Accéder aux numéros maintenant
          </button>
        </div>
      </main>
    );
  }

  if (page === "access") {
    return (
      <main className="min-h-screen bg-black text-white p-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-zinc-900 border border-yellow-400 rounded-3xl p-8 mb-8">
            <h1 className="text-4xl font-bold text-yellow-400 mb-2">Accès privé débloqué</h1>
            <p className="text-gray-300">
              Voici les numéros inclus dans ton {paidPack?.title}. Contact direct par WhatsApp.
            </p>
          </div>

          <div className="grid gap-4">
            {contacts.map((contact, index) => (
              <div key={index} className="bg-zinc-900 border border-yellow-400 rounded-2xl p-5 shadow-xl">
                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <div>
                    <h2 className="text-xl font-bold text-yellow-400">{contact.name}</h2>
                    <p className="mt-2">Téléphone : {contact.phone}</p>
                    <p>WhatsApp : {contact.whatsapp}</p>
                    <p className="text-gray-300 mt-1">{contact.info}</p>
                  </div>

                  <a
                    href={`https://wa.me/${contact.whatsapp.replace(/[^0-9]/g, "")}`}
                    className="bg-green-500 text-white px-5 py-3 rounded-xl font-bold"
                  >
                    Contacter WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => setPage("home")}
            className="mt-8 bg-white text-black px-6 py-3 rounded-xl font-bold"
          >
            Retour accueil
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white overflow-hidden">
      <section className="relative px-8 py-16 text-center">
        <div className="absolute inset-0 bg-gradient-to-b from-yellow-500/10 to-black pointer-events-none" />

        <div className="relative max-w-3xl mx-auto">
          <div className="inline-block bg-yellow-400 text-black px-4 py-2 rounded-full font-bold text-sm mb-6">
            Plateforme fournisseur 1.1
          </div>

          <h1 className="text-5xl md:text-6xl font-black text-yellow-400 mb-5">
            FOURNISEUR 1.1
          </h1>

          <p className="text-gray-300 text-lg leading-8">
            Achète ton accès fournisseur en ligne. Après paiement sécurisé, les numéros sont affichés automatiquement sur une page privée.
          </p>

          <div className="mt-8 grid sm:grid-cols-3 gap-4 text-sm">
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4">✅ Paiement sécurisé</div>
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4">⚡ Accès instantané</div>
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4">📞 Numéros après paiement</div>
          </div>

          <div className="mt-8 bg-zinc-900 border border-yellow-400 rounded-2xl p-5 inline-block shadow-2xl">
            <p className="text-yellow-400 font-bold mb-2">💳 Moyens de paiement</p>
            <p className="text-gray-200">Visa • Mastercard • Apple Pay • Revolut</p>
          </div>
        </div>
      </section>

      <section className="px-8 pb-8 text-center">
        <div className="max-w-3xl mx-auto bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-2xl">
          <h2 className="text-2xl font-bold text-yellow-400 mb-3">Contact Support</h2>
          <p className="text-gray-300 mb-3">
            Pour tout problème de vente ou question concernant votre accès, vous pouvez contacter directement le propriétaire du Telegram.
          </p>
          <p className="text-gray-300 mb-5">Support disponible 7j/7 • Réponse rapide après achat</p>
          <a
            href="https://t.me/Fourniseur1er"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-green-500 text-white px-6 py-3 rounded-xl font-bold hover:scale-105 transition"
          >
            Contacter le support
          </a>
        </div>
      </section>

      <section className="px-8 pb-16">
        <div className="grid md:grid-cols-2 gap-8 w-full max-w-5xl mx-auto">
          {Object.values(PACKS).map((pack) => (
            <div key={pack.id} className="bg-zinc-900 border border-yellow-400 rounded-3xl p-7 shadow-2xl">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <h2 className="text-2xl font-bold">{pack.title}</h2>
                  <p className="text-gray-300">{pack.subtitle}</p>
                </div>
                <p className="text-4xl text-yellow-400 font-black">{pack.price}</p>
              </div>

              <ul className="mb-7 space-y-3 text-sm text-gray-200">
                <li>✔ Numéros débloqués après paiement</li>
                <li>✔ Bouton WhatsApp pour chaque fournisseur</li>
                <li>✔ Paiement Visa / Apple Pay via Stripe</li>
                <li>✔ Paiement Revolut disponible</li>
              </ul>

              <button
                onClick={() => openCheckout(pack)}
                className="w-full bg-yellow-400 text-black py-4 rounded-xl font-bold hover:scale-105 transition"
              >
                Acheter maintenant
              </button>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
