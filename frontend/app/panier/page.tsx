"use client";

import { AnnouncementBar } from "@/components/announcementBar";
import { Header } from "@/components/header";
import { useCart } from "@/context/cartContext";
import Link from "next/link";
import Image from "next/image";
import { Trash2, Minus, Plus } from "lucide-react";

const FREE_SHIPPING = 60;

const price = (value: number) =>
  new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
  }).format(value);

export default function PanierPage() {
  const {
    cart,
    count,
    subtotal,
    ready,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  if (!ready) {
    return (
      <main className="min-h-screen">
        <AnnouncementBar />
        <Header />
      </main>
    );
  }

  const remaining = Math.max(0, FREE_SHIPPING - subtotal);

  return (
    <main className="min-h-screen overflow-hidden text-[#182132]">
      <AnnouncementBar />
      <Header />

      <section className="px-4 py-14 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-[1200px]">
          <header className="mb-12 text-center">
            <p className="text-sm uppercase tracking-[0.25em] text-[#b77b80]">
              Mes Boucles et Moi
            </p>

            <h1 className="mt-3 font-serif text-4xl text-[#bd6475]">
              Mon panier
            </h1>

            <p className="mt-4 font-serif italic text-[#754b52]">
              Retrouvez vos créations préférées ♡
            </p>
          </header>

          {cart.length === 0 ? (
            <div className="py-16 text-center">
              <div className="mb-5 text-6xl text-[#d9a5a8]">♡</div>

              <h2 className="font-serif text-2xl text-[#754b52]">
                Votre panier est encore vide
              </h2>

              <p className="mt-4 text-[#766568]">
                Découvrez nos créations et trouvez votre bonheur.
              </p>

              <Link
                href="/creation"
                className="mt-8 inline-flex rounded-full bg-[#c9667a] px-8 py-3 text-white hover:bg-[#a94e63]"
              >
                Découvrir les créations →
              </Link>
            </div>
          ) : (
            <div className="grid items-start gap-10 lg:grid-cols-[1fr_360px]">
              <div>
                <div className="mb-6 flex justify-between border-b border-[#dfc2bc] pb-4">
                  <h2 className="font-serif text-xl text-[#754b52]">
                    Mes articles ({count})
                  </h2>

                  <button
                    onClick={() => {
                      if (window.confirm("Vider entièrement le panier ?")) {
                        clearCart();
                      }
                    }}
                    className="text-sm text-[#a66c74] underline"
                  >
                    Vider le panier
                  </button>
                </div>

                <div className="space-y-7">
                  {cart.map((item) => (
                    <article
                      key={item.cartId}
                      className="flex flex-col gap-5 border-b border-[#dfc2bc] pb-7 sm:flex-row"
                    >
                      <div className="relative h-32 w-full shrink-0 overflow-hidden rounded-xl sm:w-32">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="128px"
                          className="object-contain"
                        />
                      </div>

                      <div className="flex flex-1 flex-col justify-between gap-5 sm:flex-row">
                        <div>
                          <h3 className="font-serif text-xl text-[#754b52]">
                            {item.name}
                          </h3>

                          {item.color && (
                            <p className="mt-2 text-sm text-[#766568]">
                              Couleur : {item.color}
                            </p>
                          )}

                          {item.material && (
                            <p className="text-sm text-[#766568]">
                              Matière : {item.material}
                            </p>
                          )}

                          {item.personalization && (
                            <p className="text-sm text-[#766568]">
                              Personnalisation : {item.personalization}
                            </p>
                          )}

                          {item.chain && (
                            <p className="text-sm text-[#766568]">
                              Chaîne : {item.chain}
                            </p>
                          )}

                          <button
                            onClick={() => removeItem(item.cartId)}
                            className="mt-4 flex items-center gap-2 text-xs text-[#a66c74] hover:text-[#bd6475]"
                          >
                            <Trash2 size={14} />
                            Supprimer
                          </button>
                        </div>

                        <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                          <div className="flex items-center rounded-full border border-[#dfc2bc]">
                            <button
                              aria-label="Diminuer"
                              onClick={() =>
                                updateQuantity(item.cartId, item.quantity - 1)
                              }
                              disabled={item.quantity <= 1}
                              className="px-3 py-2 disabled:opacity-30"
                            >
                              <Minus size={14} />
                            </button>

                            <span className="min-w-8 text-center text-sm">
                              {item.quantity}
                            </span>

                            <button
                              aria-label="Augmenter"
                              onClick={() =>
                                updateQuantity(item.cartId, item.quantity + 1)
                              }
                              className="px-3 py-2"
                            >
                              <Plus size={14} />
                            </button>
                          </div>

                          <p className="font-medium text-[#754b52]">
                            {price(item.price * item.quantity)}
                          </p>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>

                <Link
                  href="/creation"
                  className="mt-8 inline-block text-sm text-[#a66c74] hover:underline"
                >
                  ← Continuer mes achats
                </Link>
              </div>

              <aside className="rounded-2xl border border-[#dfc2bc] p-6">
                <h2 className="font-serif text-2xl text-[#754b52]">
                  Récapitulatif
                </h2>

                <div className="my-6 space-y-4 border-b border-[#dfc2bc] pb-6">
                  <div className="flex justify-between text-sm">
                    <span>Articles ({count})</span>
                    <span>{price(subtotal)}</span>
                  </div>

                  <div className="flex justify-between text-sm">
                    <span>Livraison</span>
                    <span>À calculer</span>
                  </div>
                </div>

                <div className="flex justify-between font-serif text-lg">
                  <span>Sous-total</span>
                  <span className="text-[#bd6475]">{price(subtotal)}</span>
                </div>

                <p className="mt-5 text-xs leading-6 text-[#8d7779]">
                  {remaining > 0
                    ? `Plus que ${price(remaining)} pour bénéficier de la livraison offerte !`
                    : "Vous bénéficiez de la livraison offerte !"}
                </p>

                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#f0dfdc]">
                  <div
                    className="h-full rounded-full bg-[#c9667a]"
                    style={{
                      width: `${Math.min((subtotal / FREE_SHIPPING) * 100, 100)}%`,
                    }}
                  />
                </div>

                <Link
                  href="/commande"
                  className="mt-8 flex justify-center rounded-full bg-[#c9667a] px-5 py-3 text-white transition hover:bg-[#a94e63]"
                >
                  Passer ma commande →
                </Link>

                <p className="mt-4 text-center text-xs text-[#8d7779]">
                  Le total définitif sera calculé à la commande.
                </p>
              </aside>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
