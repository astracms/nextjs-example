import Link from 'next/link'
import { astracms } from '@/lib/astracms'
import Image from 'next/image'

/**
 * Blog listing page
 * Fetches all blog posts and displays them in a grid layout
 */
export default async function BlogPage() {
    const posts = await astracms.getPosts({
        categories: ['blog'],
        format: 'html',
        limit: 20,
    })

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
            <main className="mx-auto max-w-4xl px-6 py-16">
                {/* Header */}
                <div className="mb-12">
                    <Link
                        href="/"
                        className="mb-4 inline-block text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
                    >
                        ← Back to Home
                    </Link>
                    <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">
                        Blog
                    </h1>
                    <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                        Latest articles and updates
                    </p>
                </div>

                {/* Posts Grid */}
                {posts.length > 0 ? (
                    <div className="grid gap-8 sm:grid-cols-2">
                        {posts.map((post) => (
                            <article
                                key={post.id}
                                className="group rounded-xl border border-zinc-200 bg-white overflow-hidden transition hover:border-zinc-300 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700"
                            >
                                {post.coverImage && (
                                    <div className="aspect-video overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                                        <Image
                                            src={post.coverImage}
                                            alt={post.title}
                                            width={450}
                                            height={450}
                                            className="object-cover transition group-hover:scale-105"
                                        />
                                    </div>
                                )}
                                <div className="p-6">
                                    <h2 className="mb-2 text-lg font-semibold text-zinc-900 group-hover:text-zinc-600 dark:text-zinc-50 dark:group-hover:text-zinc-300">
                                        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                                    </h2>
                                    {post.description && (
                                        <p className="mb-4 line-clamp-2 text-sm text-zinc-600 dark:text-zinc-400">
                                            {post.description}
                                        </p>
                                    )}
                                    <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-500">
                                        {post.publishedAt && (
                                            <time dateTime={post.publishedAt}>
                                                {new Date(post.publishedAt).toLocaleDateString('en-US', {
                                                    year: 'numeric',
                                                    month: 'long',
                                                    day: 'numeric',
                                                })}
                                            </time>
                                        )}
                                        <Link
                                            href={`/blog/${post.slug}`}
                                            className="font-medium text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-50"
                                        >
                                            Read more →
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                ) : (
                    <div className="rounded-xl border border-zinc-200 bg-white p-12 text-center dark:border-zinc-800 dark:bg-zinc-900">
                        <p className="text-zinc-600 dark:text-zinc-400">
                            No posts found. Create some content in your AstraCMS dashboard.
                        </p>
                    </div>
                )}
            </main>
        </div>
    )
}