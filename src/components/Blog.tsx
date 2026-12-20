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

export function BlogPage() {
  return (
    <main className="page-shell" style={{ backgroundImage: `url(${background})` }}>
      <div className="section">
        <div className="glass-box">
          <a className="blog-back" href="./#blog">← Back to AU-STELLAR LIFE</a>
          <h1>Build, Refine &amp; Rise With Intention</h1>
          <div className="blog-posts">
            {posts.map(post => (
              <article key={post.title}>
                <span>{post.topic}</span>
                <h2>{post.title}</h2>
                <p>{post.intro}</p>
                {post.paragraphs.map(text => <p key={text}>{text}</p>)}
              </article>
            ))}
          </div>
          <a className="primary-button" href="./#blog">Back to AU-STELLAR LIFE</a>
        </div>
      </div>
    </main>
  )
}
