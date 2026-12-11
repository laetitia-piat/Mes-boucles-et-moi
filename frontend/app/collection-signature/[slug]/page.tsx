import Image from "next/image";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/productCard";
import { getCollection } from "@/lib/api/collection";
type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function CollectionPage({ params }: Props) {
  const { slug } = await params;

  /*   let collection;

  try {
    collection = await getCollection(slug);
  } catch (error) {
    console.error("Erreur lors du chargement de la collection :", error);
    notFound();
  }

  if (!collection) {
    notFound();
  } */

  const collection = await getCollection(slug);

  if (!collection) {
    notFound();
  }

  return (
    <main className="min-h-screen">
      {/* En-tête de la collection */}
      <section className="relative flex min-h-[350px] items-center justify-center overflow-hidden bg-pink-50">
        {collection.image && (
          <Image
            src={collection.image}
            alt={collection.name}
            fill
            priority
            className="object-cover"
          />
        )}

        <div className="absolute inset-0 bg-black/30" />

        <div className="relative z-10 px-6 py-20 text-center text-white">
          <p className="mb-3 text-sm uppercase tracking-[0.3em]">
            Collection Signature
          </p>

          <h1 className="text-4xl font-semibold md:text-6xl">
            {collection.name}
          </h1>

          {collection.description && (
            <p className="mt-4 text-lg">{collection.description}</p>
          )}
        </div>
      </section>

      {/* Présentation des produits */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="mb-3 text-center text-3xl font-semibold">
          Découvrir la collection {collection.name}
        </h2>

        <p className="mb-12 text-center text-gray-500">
          Des pièces sélectionnées avec soin.
        </p>

        {collection.products?.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {collection.products.map((product: any) => (
              <ProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                description={product.description}
                price={product.price}
                image={product.image}
                reviews={product.reviews}
                link={`/produit/${product.id}`}
                slug={product.slug}
              />
            ))}
          </div>
        ) : (
          <p className="py-12 text-center text-gray-500">
            Les bijoux de cette collection seront bientôt disponibles.
          </p>
        )}
      </section>
    </main>
  );
}
