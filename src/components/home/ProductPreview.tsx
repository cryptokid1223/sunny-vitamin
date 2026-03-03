import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { products } from "@/data/products";
import { Badge } from "@/components/ui/Badge";

const previewIds = ["sunny-tub-original", "sunny-travel-original"] as const;

export function ProductPreview() {
  const previewProducts = products.filter((p) =>
    previewIds.includes(p.id as (typeof previewIds)[number])
  );

  return (
    <section className="section">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="font-heading text-2xl font-semibold text-deep-navy sm:text-3xl">
            Our Products
          </h2>
          <p className="mt-2 text-sm sm:text-base text-warm-gray">
            Choose a tub for home or travel packs for life on-the-go — or mix
            and match both.
          </p>
        </div>
        <Link href="/shop" className="hidden sm:block">
          <Button variant="outline" size="sm">
            View all products
          </Button>
        </Link>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {previewProducts.map((product) => (
          <article
            key={product.id}
            className="card-soft flex flex-col justify-between bg-cloud-white p-5"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-heading text-lg font-semibold text-deep-navy">
                  {product.name}
                </h3>
                {product.badge && (
                  <Badge variant="solid">{product.badge}</Badge>
                )}
              </div>
              <div className="flex gap-4">
                <div className="flex h-32 w-32 flex-none items-center justify-center rounded-2xl bg-gradient-to-tr from-sunny-yellow/70 via-soft-peach to-sky-blue/80 text-center text-[11px] font-medium text-deep-navy">
                  <div>
                    <div className="mb-1 text-3xl" aria-hidden>
                      ☀️
                    </div>
                    <p>
                      Product Image
                      <br />
                      {product.type === "tub" ? "Tub" : "Travel Pack"}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-warm-gray">{product.description}</p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-deep-navy">
                  ${product.price.toFixed(2)}
                </p>
                <p className="text-xs text-warm-gray">Free shipping over $50</p>
              </div>
              <Link href={`/shop/${product.id}`}>
                <Button size="md">Add to Cart</Button>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

