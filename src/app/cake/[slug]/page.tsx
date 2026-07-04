import { notFound } from 'next/navigation'
import { products } from '@/lib/products'
import CakeDetailClient from '@/components/CakeDetailClient'

// Generate static params for all product routes at build time
export function generateStaticParams() {
  return products.map((p) => ({
    slug: p.slug,
  }))
}

interface ProductPageProps {
  params: {
    slug: string
  }
}

export default function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = params

  // Find product
  const product = products.find((p) => p.slug === slug)
  if (!product) {
    notFound()
  }

  // Find related cakes (same category, up to 3 items)
  const relatedCakes = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3)

  return <CakeDetailClient product={product} relatedCakes={relatedCakes} />
}
