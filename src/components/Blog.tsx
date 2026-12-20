import { useEffect, useState, type FormEvent } from 'react'
import { getSupabaseClient, isSupabaseConfigured } from '../lib/supabase'
import background from '../assets/aulogo.jpg'
import './blog.css'

const posts = [
  {
    topic: 'Personal growth',
    title: 'A promise small enough to keep on a hard day',
    intro: 'You planned a long walk after work. Then dinner ran late, and now you have ten minutes before dark.',
    paragraphs: [
      'This is where it helps to decide ahead of time what counts on a hard day. A walk around the block still gets you out the door. It also gives you a chance to notice how you feel once you start.',
      'Pick one promise you keep putting off. Write down the smallest version you would still be glad you did. Give it a place in your day, like the few minutes after you clear the dinner table.',
      'At the end of the week, look back. Which part of the plan made it easier to show up? Keep that part when you make your next promise.',
    ],
  },
  {
    topic: 'Relationships',
    title: 'Before you offer advice, ask one question',
    intro: 'Someone you love starts telling you about a rough day. Halfway through the story, you already have a solution.',
    paragraphs: [
      'Let them finish. Then ask, “Would it help to talk through some ideas, or do you want me to listen for a while?” Give them a moment to decide.',
      'If they want you to listen, try putting what you heard into your own words. “It sounds like you worked all week on that proposal and never got a chance to explain it. Did I get that right?”',
      'Leave room for a correction. They might tell you the hardest part was walking into the meeting alone. Now you know what to ask about next.',
    ],
  },
  {
    topic: 'Community',
    title: 'Make a specific offer to a neighbor',
    intro: '“Let me know if you need anything” leaves the other person with a job. They have to figure out what to ask for.',
    paragraphs: [
      'Start with something already on your calendar. If you’re heading to the grocery store on Saturday, ask a neighbor, “Can I pick up a few things for you while I’m there?”',
      'A clear offer gives them a sense of what you have time for. Make it easy to decline, too. If they say they’re all set, let that be enough.',
      'Think about the next seven days. Where could you make room for someone else in a routine you already have?',
    ],
  },
]

export function Blog() {
  return (
    <section id="blog" className="section" aria-labelledby="blog-title">
      <div className="glass-box">
        <p className="eyebrow">AU-STELLAR LIFE Blog</p>
        <h2 id="blog-title">Build, Refine &amp; Rise With Intention</h2>
        <p>Explore small ways to keep promises to yourself, listen to someone you love, and show up for your community.</p>
        <a href="?page=blog" className="primary-button">Read the Blog</a>
      </div>
    </section>
  )
}

type Post = { id: string; topic: string; title: string; body: string }
const originals = posts.map(({ topic, title, intro, paragraphs }, index) => ({
  id: String(index), topic, title, body: [intro, ...paragraphs].join('\n\n'),
}))

export function BlogPage() {
  const [articles, setArticles] = useState<Post[]>(originals)
  const [admin, setAdmin] = useState(false)
  const [ready, setReady] = useState(false)
  const [draft, setDraft] = useState<Post | null>(null)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (!isSupabaseConfigured) return
    const client = getSupabaseClient()
    let active = true
    let revision = 0
    const { data: listener } = client.auth.onAuthStateChange((_, session) => {
      const current = ++revision
      setAdmin(false)
      if (!session) {
        setDraft(null)
        return
      }
      void Promise.resolve().then(async () => {
        const { data } = await client.from('user_roles').select('role').eq('user_id', session.user.id).single()
        if (active && current === revision) setAdmin(data?.role === 'admin')
      })
    })
    void client.from('blog_posts').select('*').order('created_at', { ascending: false }).then(({ data }) => {
      if (active && data) {
        setArticles(data)
        setReady(true)
      }
    })
    return () => {
      active = false
      listener.subscription.unsubscribe()
    }
  }, [])

  function openEditor(post: Post) {
    setMessage('')
    setDraft(post)
    requestAnimationFrame(() => document.getElementById('post-title')?.focus())
  }

  async function publish(event: FormEvent) {
    event.preventDefault()
    if (!admin || !draft || saving || !ready) return
    const values = { topic: draft.topic.trim(), title: draft.title.trim(), body: draft.body.trim() }
    if (!values.topic || !values.title || !values.body) {
      setMessage('Enter a topic, title and post before publishing.')
      return
    }
    setSaving(true)
    setMessage('')
    try {
      const table = getSupabaseClient().from('blog_posts')
      const query = draft.id ? table.update(values).eq('id', draft.id) : table.insert(values)
      const { data, error } = await query.select('*').single()
      if (error || !data) throw new Error()
      setArticles(list => draft.id ? list.map(item => item.id === data.id ? data : item) : [data, ...list])
      setDraft(null)
      setMessage(draft.id ? 'Post updated.' : 'Post published.')
    } catch {
      setMessage('Could not confirm publication. Keep your text and check your connection and admin access.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <main className="page-shell" style={{ backgroundImage: `url(${background})` }}>
      <div className="section">
        <div className="glass-box">
          <a className="blog-back" href="./#blog">← Back to AU-STELLAR LIFE</a>
          <h1>Build, Refine &amp; Rise With Intention</h1>
          {admin && !ready && <p>Publishing is unavailable. Check the blog database connection.</p>}
          {admin && ready && (draft ? (
            <form className="blog-editor" onSubmit={publish}>
              <h2>{draft.id ? 'Edit post' : 'New post'}</h2>
              <label>Title<input id="post-title" required maxLength={180} value={draft.title} disabled={saving}
                onChange={e => setDraft({ ...draft, title: e.target.value })} /></label>
              <label>Topic<input required maxLength={80} value={draft.topic} disabled={saving}
                onChange={e => setDraft({ ...draft, topic: e.target.value })} /></label>
              <label>Post<textarea required maxLength={50000} rows={12} value={draft.body} disabled={saving}
                onChange={e => setDraft({ ...draft, body: e.target.value })} /></label>
              <small>Publishing makes this post public immediately.</small>
              <div>
                <button className="primary-button" disabled={saving}>{saving ? 'Saving…' : draft.id ? 'Update post' : 'Publish post'}</button>
                <button className="secondary-button" type="button" disabled={saving} onClick={() => { setDraft(null); setMessage('') }}>Cancel</button>
              </div>
            </form>
          ) : (
            <button className="primary-button" onClick={() => openEditor({ id: '', title: '', topic: '', body: '' })}>Add blog post</button>
          ))}
          <div role="status">{message}</div>
          <div className="blog-posts">
            {articles.map(post => (
              <article key={post.id}>
                <span>{post.topic}</span>
                <h2>{post.title}</h2>
                {post.body.split(/\n\s*\n/).map((text, index) => <p key={index}>{text}</p>)}
                {admin && ready && !draft && <button className="secondary-button" onClick={() => openEditor(post)}>Edit post</button>}
              </article>
            ))}
          </div>
          <a className="primary-button" href="./#blog">Back to AU-STELLAR LIFE</a>
        </div>
      </div>
    </main>
  )
}
