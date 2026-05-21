// Curated #AITEAM Threads posts to embed on the Community page.
// To add a post: paste the full Threads post URL below.
// Get the URL from: Threads post → ··· menu → Copy link
// Format: https://www.threads.net/@username/post/POST_ID

export interface ThreadsPost {
  url: string
  label?: string  // optional tag shown above the embed (e.g. talent name)
}

export const THREADS_POSTS: ThreadsPost[] = [
  // Add post URLs here — example:
  // { url: 'https://www.threads.net/@aiteam.official/post/ABC123', label: 'AI Team' },
]
