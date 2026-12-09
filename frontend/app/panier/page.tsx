"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { AnnouncementBar } from "@/components/announcementBar";
import { Header } from "@/components/header";

type CartItem = {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
  customizable?: boolean;
};

const CART_KEY = "mes-boucles-cart";
const FREE_SHIPPING_THRESHOLD = 60;

export default function PanierPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  // Récupération du panier au chargement
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_KEY);

      if (savedCart) {
        setCart(JSON.parse(savedCart));
      }
    } catch (error) {
      console.error("Erreur de lecture du panier :", error);
    }

    setLoaded(true);
  }, []);

  // Sauvegarde du panier
  useEffect(() => {
    if (loaded) {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    }
  }, [cart, loaded]);

  // Modifier la quantité
  const updateQuantity = (id: number, quantity: number) => {
    if (quantity < 1) return;

    setCart((previous) =>
      previous.map((item) => (item.id === id ? { ...item, quantity } : item)),
    );
  };

  // Supprimer un article
  const removeItem = (id: number) => {
    setCart((previous) => previous.filter((item) => item.id !== id));
  };

  // Vider le panier
  const clearCart = () => {
    setCart([]);
  };

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - subtotal,
  );

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "EUR",
    }).format(price);

  if (!loaded) {
    return (
      <main className="min-h-screen text-[#182132]">
        <AnnouncementBar />
        <Header />
      </main>
    );
  }

  return (
    <main className="min-h-screen overflow-hidden text-[#182132]">
      <AnnouncementBar />
      <Header />

      <section className="px-4 pb-20 pt-12 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-[1250px]">
          {/* TITRE */}
          <div className="mb-12 text-center">
            <p className="mb-3 text-sm uppercase tracking-[0.25em] text-[#b77b80]">
              Mes Boucles et Moi
            </p>

            <h1 className="font-serif text-4xl text-[#bd6475] sm:text-5xl">
              Mon panier
            </h1>

            <div className="mx-auto my-5 flex items-center justify-center gap-3">
              <span className="h-px w-16 bg-[#d9a5a8]" />
              <span className="text-xl text-[#bd6475]">♡</span>
              <span className="h-px w-16 bg-[#d9a5a8]" />
            </div>

            <p className="font-serif italic text-[#754b52]">
              Retrouvez vos créations préférées.
            </p>
          </div>

          {/* PANIER VIDE */}
          {cart.length === 0 ? (
            <div className="mx-auto max-w-xl py-16 text-center">
              <div className="mb-6 text-6xl text-[#d9a5a8]">♡</div>

              <h2 className="font-serif text-2xl text-[#754b52]">
                Votre panier est encore vide
              </h2>

              <p className="mt-4 leading-7 text-[#766568]">
                Il est temps de découvrir nos créations et de trouver le bijou
                qui vous ressemble.
              </p>

              <Link
                href="/creations"
                className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#c9667a] px-8 py-3 text-white transition hover:bg-[#a94e63]"
              >
                Découvrir les créations
                <span>→</span>
              </Link>
            </div>
          ) : (
            <div className="grid items-start gap-10 lg:grid-cols-[1fr_380px]">
              {/* LISTE DES ARTICLES */}
              <div>
                <div className="mb-6 flex items-center justify-between border-b border-[#dfc2bc] pb-4">
                  <h2 className="font-serif text-xl text-[#754b52]">
                    Mes articles ({totalItems})
                  </h2>

                  <button
                    onClick={clearCart}
                    className="text-sm text-[#a66c74] underline underline-offset-4 transition hover:text-[#bd6475]"
                  >
                    Vider le panier
                  </button>
                </div>

                <div className="space-y-6">
                  {cart.map((item) => (
                    <article
                      key={item.id}
                      className="flex flex-col gap-5 border-b border-[#dfc2bc] pb-6 sm:flex-row sm:items-center"
                    >
                      {/* PHOTO */}
                      <div className="h-32 w-full shrink-0 overflow-hidden rounded-xl sm:w-32">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                      </div>

                      {/* INFORMATIONS */}
                      <div className="flex flex-1 flex-col justify-between gap-4 sm:flex-row sm:items-center">
                        <div>
                          <h3 className="font-serif text-xl text-[#754b52]">
                            {item.name}
                          </h3>

                          {item.customizable && (
                            <p className="mt-1 text-sm text-[#a66c74]">
                              Personnalisable
                            </p>
                          )}

                          <p className="mt-2 text-sm text-[#766568]">
                            {formatPrice(item.price)}
                          </p>

                          <button
                            onClick={() => removeItem(item.id)}
                            className="mt-3 text-xs text-[#a66c74] underline underline-offset-4 hover:text-[#bd6475]"
                          >
                            Supprimer
                          </button>
                        </div>

                        {/* QUANTITÉ ET PRIX */}
                        <div className="flex items-center justify-between gap-5 sm:flex-col sm:items-end">
                          <div className="flex items-center rounded-full border border-[#dfc2bc]">
                            <button
                              onClick={() =>
                                updateQuantity(item.id, item.quantity - 1)
                              }
                              disabled={item.quantity <= 1}
                              aria-label="Diminuer la quantité"
                              className="px-3 py-2 text-[#754b52] disabled:opacity-30"
                            >
                              −
                            </button>

                            <span className="min-w-8 text-center text-sm">
                              {item.quantity}
                            </span>

                            <button
                              onClick={() =>
                                updateQuantity(item.id, item.quantity + 1)
                              }
                              aria-label="Augmenter la quantité"
                              className="px-3 py-2 text-[#754b52]"
                            >
                              +
                            </button>
                          </div>

                          <p className="font-medium text-[#754b52]">
                            {formatPrice(item.price * item.quantity)}
                          </p>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>

                <Link
                  href="/creations"
                  className="mt-8 inline-flex items-center gap-2 text-sm text-[#a66c74] transition hover:text-[#bd6475]"
                >
                  <span>←</span>
                  Continuer mes achats
                </Link>
              </div>

              {/* RÉCAPITULATIF */}
              <aside className="rounded-2xl border border-[#dfc2bc] p-6">
                <h2 className="font-serif text-2xl text-[#754b52]">
                  Récapitulatif
                </h2>

                <div className="my-6 space-y-4 border-b border-[#dfc2bc] pb-6">
                  <div className="flex justify-between text-sm text-[#766568]">
                    <span>Articles ({totalItems})</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>

                  <div className="flex justify-between text-sm text-[#766568]">
                    <span>Livraison</span>
                    <span className="text-right">À calculer</span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="font-serif text-xl text-[#754b52]">
                    Sous-total
                  </span>

                  <span className="text-xl font-semibold text-[#bd6475]">
                    {formatPrice(subtotal)}
                  </span>
                </div>

                <p className="mt-4 text-xs leading-6 text-[#8d7779]">
                  {remainingForFreeShipping > 0
                    ? `Plus que ${formatPrice(remainingForFreeShipping)} pour bénéficier de la livraison offerte !`
                    : "Vous bénéficiez de la livraison offerte !"}
                </p>

                {/* BARRE LIVRAISON */}
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#f0dfdc]">
                  <div
                    className="h-full rounded-full bg-[#c9667a] transition-all"
                    style={{
                      width: `${Math.min(
                        (subtotal / FREE_SHIPPING_THRESHOLD) * 100,
                        100,
                      )}%`,
                    }}
                  />
                </div>

                <Link
                  href="/commande"
                  className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-[#c9667a] px-5 py-3 text-center text-white transition hover:bg-[#a94e63]"
                >
                  Passer ma commande
                  <span>→</span>
                </Link>

                <p className="mt-4 text-center text-xs text-[#8d7779]">
                  Paiement sécurisé lors de la validation de commande.
                </p>
              </aside>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
