import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { astracms } from '@/lib/astracms'

/**
 * Generate static paths for all blog posts
 * This enables Static Site Generation (SSG) for blog posts
 */
export async function generateStaticParams() {
    const posts = await astracms.getPosts()
    return posts.map((post) => ({ slug: post.slug }))
}

/**
 * Generate metadata for SEO
 */
export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>
}) {
    const { slug } = await params
    const post = await astracms.getPost(slug)

    if (!post) {
        return { title: 'Post Not Found' }
    }

    return {
        title: post.title,
        description: post.description,
        openGraph: {
            title: post.title,
            description: post.description,
            images: post.coverImage ? [post.coverImage] : undefined,
            type: 'article',
            publishedTime: post.publishedAt,
            modifiedTime: post.updatedAt,
        },
    }
}

/**
 * Individual blog post page
 * Displays full post content with cover image and metadata
 */
export default async function PostPage({
    params,
}: {
    params: Promise<{ slug: string }>
}) {
    const { slug } = await params
    const post = await astracms.getPost(slug)

    if (!post) {
        notFound()
    }

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
            <article className="mx-auto max-w-3xl px-6 py-16">
                {/* Navigation */}
                <Link
                    href="/blog"
                    className="mb-8 inline-block text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
                >
                    ← Back to Blog
                </Link>

                {/* Post Header */}
                <header className="mb-8">
                    <h1 className="mb-4 text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
                        {post.title}
                    </h1>

                    {/* Meta info */}
                    <div className="flex flex-wrap items-center gap-4 text-sm text-zinc-600 dark:text-zinc-400">
                        {post.publishedAt && (
                            <time dateTime={post.publishedAt}>
                                {new Date(post.publishedAt).toLocaleDateString('en-US', {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric',
                                })}
                            </time>
                        )}
                        {post.authors && post.authors.length > 0 && (
                            <span>
                                by{' '}
                                {post.authors.map((author) => author.name).join(', ')}
                            </span>
                        )}
                        {post.category && (
                            <span className="rounded-full bg-zinc-200 px-3 py-1 text-xs font-medium dark:bg-zinc-800">
                                {post.category.name}
                            </span>
                        )}
                    </div>
                </header>

                {/* Cover Image */}
                {post.coverImage && (
                    <div className="relative mb-8 aspect-video overflow-hidden rounded-xl bg-zinc-100 dark:bg-zinc-800">
                        <Image
                            src={post.coverImage}
                            alt={post.title}
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>
                )}

                {/* Post Content */}
                <div
                    className="prose prose-zinc max-w-none dark:prose-invert prose-headings:font-semibold prose-a:text-zinc-900 dark:prose-a:text-zinc-50"
                    dangerouslySetInnerHTML={{ __html: post.content }}
                />

                {/* Tags */}
                {post.tags && post.tags.length > 0 && (
                    <div className="mt-8 flex flex-wrap gap-2 border-t border-zinc-200 pt-8 dark:border-zinc-800">
                        {post.tags.map((tag) => (
                            <span
                                key={tag.id}
                                className="rounded-full bg-zinc-100 px-3 py-1 text-sm text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                            >
                                #{tag.name}
                            </span>
                        ))}
                    </div>
                )}
            </article>
        </div>
    )
}