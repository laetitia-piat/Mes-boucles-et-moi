"use client";

import { useState } from "react";
import Link from "next/link";

import { AnnouncementBar } from "@/components/announcementBar";
import { Header } from "@/components/header";
import { useCart } from "@/context/cartContext";

const formatPrice = (value: number) =>
  new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
  }).format(value);

export default function CommandePage() {
  const { cart, subtotal, count, ready } = useCart();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    postalCode: "",
    city: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  function updateField(
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    setForm((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (cart.length === 0) return;

    // Préparation uniquement : aucune commande n'est encore créée
    // et aucun paiement n'est déclenché.
    const checkoutDraft = {
      customer: form,
      items: cart,
      subtotal,
      itemCount: count,
    };

    console.log("Brouillon de commande :", checkoutDraft);

    setSubmitted(true);
  }

  if (!ready) {
    return (
      <main className="min-h-screen">
        <AnnouncementBar />
        <Header />
      </main>
    );
  }

  return (
    <main className="min-h-screen overflow-hidden text-[#182132]">
      <AnnouncementBar />
      <Header />

      <section className="px-4 py-14 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-[1150px]">
          <header className="mb-12 text-center">
            <p className="text-sm uppercase tracking-[0.25em] text-[#b77b80]">
              Mes Boucles et Moi
            </p>

            <h1 className="mt-3 font-serif text-4xl text-[#bd6475]">
              Finaliser ma commande
            </h1>

            <p className="mt-4 font-serif italic text-[#754b52]">
              Encore quelques informations avant de préparer votre commande ♡
            </p>
          </header>

          {submitted ? (
            <div className="mx-auto max-w-xl rounded-2xl border border-[#dfc2bc] p-8 text-center">
              <span className="text-4xl text-[#bd6475]">♡</span>

              <h2 className="mt-4 font-serif text-2xl text-[#754b52]">
                Vos informations sont prêtes !
              </h2>

              <p className="mt-4 leading-7 text-[#766568]">
                Votre récapitulatif a été préparé, mais aucune commande n'a
                encore été enregistrée et aucun paiement n'a été effectué.
              </p>

              <button
                onClick={() => setSubmitted(false)}
                className="mt-6 rounded-full border border-[#c9667a] px-6 py-3 text-[#a94e63]"
              >
                Modifier mes informations
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div className="py-16 text-center">
              <h2 className="font-serif text-2xl text-[#754b52]">
                Votre panier est vide
              </h2>

              <Link
                href="/creation"
                className="mt-7 inline-flex rounded-full bg-[#c9667a] px-7 py-3 text-white"
              >
                Découvrir les créations →
              </Link>
            </div>
          ) : (
            <div className="grid items-start gap-10 lg:grid-cols-[1fr_380px]">
              <form onSubmit={handleSubmit} className="space-y-8">
                <div>
                  <h2 className="mb-5 font-serif text-2xl text-[#754b52]">
                    Vos coordonnées
                  </h2>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field
                      label="Prénom"
                      name="firstName"
                      value={form.firstName}
                      onChange={updateField}
                    />

                    <Field
                      label="Nom"
                      name="lastName"
                      value={form.lastName}
                      onChange={updateField}
                    />

                    <Field
                      label="Adresse e-mail"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={updateField}
                    />

                    <Field
                      label="Téléphone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={updateField}
                    />
                  </div>
                </div>

                <div>
                  <h2 className="mb-5 font-serif text-2xl text-[#754b52]">
                    Adresse de livraison
                  </h2>

                  <div className="space-y-4">
                    <Field
                      label="Adresse"
                      name="address"
                      value={form.address}
                      onChange={updateField}
                    />

                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field
                        label="Code postal"
                        name="postalCode"
                        value={form.postalCode}
                        onChange={updateField}
                      />

                      <Field
                        label="Ville"
                        name="city"
                        value={form.city}
                        onChange={updateField}
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-[#754b52]">
                    Un message concernant votre commande ?
                  </label>

                  <textarea
                    name="message"
                    value={form.message}
                    onChange={updateField}
                    rows={4}
                    className="w-full rounded-xl border border-[#dfc2bc] bg-transparent p-4 outline-none focus:border-[#c9667a]"
                    placeholder="Précisions ou demandes particulières..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-full bg-[#c9667a] px-8 py-4 text-white transition hover:bg-[#a94e63]"
                >
                  Vérifier mes informations →
                </button>

                <p className="text-xs leading-6 text-[#8d7779]">
                  Cette étape prépare les informations de votre commande. Le
                  paiement sera disponible lorsque le système de commande
                  sécurisé sera raccordé.
                </p>
              </form>

              <aside className="rounded-2xl border border-[#dfc2bc] p-6">
                <h2 className="font-serif text-2xl text-[#754b52]">
                  Votre commande
                </h2>

                <div className="my-6 space-y-5">
                  {cart.map((item) => (
                    <div
                      key={item.cartId}
                      className="flex justify-between gap-4 border-b border-[#eadbd5] pb-4"
                    >
                      <div>
                        <p className="font-medium text-[#754b52]">
                          {item.name}
                        </p>

                        <p className="mt-1 text-xs text-[#8d7779]">
                          {item.quantity} × {formatPrice(item.price)}
                        </p>

                        <p className="mt-1 text-xs text-[#8d7779]">
                          {item.color} · {item.material}
                        </p>
                      </div>

                      <span className="text-sm font-medium">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex justify-between border-t border-[#dfc2bc] pt-5 font-serif text-lg">
                  <span>Sous-total</span>

                  <span className="text-[#bd6475]">
                    {formatPrice(subtotal)}
                  </span>
                </div>

                <p className="mt-4 text-xs leading-6 text-[#8d7779]">
                  La livraison sera calculée selon le mode d'expédition choisi
                  et les conditions applicables.
                </p>

                <Link
                  href="/panier"
                  className="mt-6 block text-center text-sm text-[#a66c74] underline underline-offset-4"
                >
                  Modifier mon panier
                </Link>
              </aside>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

function Field({
  label,
  name,
  type = "text",
  value,
  onChange,
}: {
  label: string;
  name: string;
  type?: string;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm text-[#754b52]">
        {label}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        required
        autoComplete={name}
        className="w-full rounded-xl border border-[#dfc2bc] bg-transparent px-4 py-3 outline-none transition focus:border-[#c9667a]"
      />
    </div>
  );
}
