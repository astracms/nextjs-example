import Link from 'next/link'
import { astracms } from '@/lib/astracms'
import Image from 'next/image'

export default async function Home() {
  // Fetch recent posts for the home page
  const posts = await astracms.getPosts({ limit: 3 })

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <main className="mx-auto max-w-4xl px-6 py-16">
        {/* Hero Section */}
        <section className="mb-16 text-center">
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl">
            AstraCMS + Next.js
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
            A complete example of using AstraCMS with Next.js App Router.
            Build blazing fast, content-driven websites with ease.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/blog"
              className="rounded-full bg-zinc-900 px-6 py-3 font-medium text-white transition hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              View Blog
            </Link>
            <a
              href="https://astracms.dev/docs"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-zinc-300 px-6 py-3 font-medium text-zinc-700 transition hover:border-zinc-400 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:bg-zinc-800"
            >
              Documentation
            </a>
          </div>
        </section>

        {/* Recent Posts Section */}
        <section>
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
              Recent Posts
            </h2>
            <Link
              href="/blog"
              className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
            >
              View all →
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="group rounded-xl border border-zinc-200 bg-white p-6 transition hover:border-zinc-300 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700"
              >
                {post.coverImage && (
                  <div className="mb-4 aspect-video overflow-hidden rounded-lg bg-zinc-100 dark:bg-zinc-800">
                    <Image
                      src={post.coverImage}
                      alt={post.title}
                      width={300}
                      height={300}
                      className="object-cover transition group-hover:scale-105"
                    />
                  </div>
                )}
                <h3 className="mb-2 font-semibold text-zinc-900 group-hover:text-zinc-600 dark:text-zinc-50 dark:group-hover:text-zinc-300">
                  {post.title}
                </h3>
                {post.description && (
                  <p className="line-clamp-2 text-sm text-zinc-600 dark:text-zinc-400">
                    {post.description}
                  </p>
                )}
              </Link>
            ))}
          </div>
        </section>

        {/* Features Section */}
        <section className="mt-16 rounded-2xl bg-zinc-100 p-8 dark:bg-zinc-900">
          <h2 className="mb-6 text-center text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
            What&apos;s Included
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: 'Server Components', desc: 'Full SSR/SSG support' },
              { title: 'Type Safety', desc: 'Full TypeScript support' },
              { title: 'Tailwind CSS', desc: 'Pre-configured styling' },
              { title: 'Dark Mode', desc: 'Automatic theme detection' },
              { title: 'SEO Ready', desc: 'Metadata generation helpers' },
              { title: 'Image Optimization', desc: 'Next.js Image support' },
            ].map((feature) => (
              <div key={feature.title} className="rounded-lg bg-white p-4 dark:bg-zinc-800">
                <h3 className="font-medium text-zinc-900 dark:text-zinc-50">{feature.title}</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-200 py-8 text-center text-sm text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
        Built with{' '}
        <a href="https://astracms.dev" className="font-medium hover:underline">
          AstraCMS
        </a>{' '}
        and{' '}
        <a href="https://nextjs.org" className="font-medium hover:underline">
          Next.js
        </a>
      </footer>
    </div>
  )
}
