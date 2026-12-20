begin;
create table public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  topic text not null check (char_length(trim(topic)) between 1 and 80),
  title text not null check (char_length(trim(title)) between 1 and 180),
  body text not null check (char_length(trim(body)) between 1 and 50000),
  created_at timestamptz not null default now()
);
alter table public.blog_posts enable row level security;
revoke all on public.blog_posts from public, anon, authenticated;
grant select on public.blog_posts to anon, authenticated;
grant insert (topic,title,body), update (topic,title,body) on public.blog_posts to authenticated;
create policy blog_read on public.blog_posts for select to anon, authenticated using (true);
create policy blog_create on public.blog_posts for insert to authenticated
  with check ((select public.is_admin()));
create policy blog_edit on public.blog_posts for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
insert into public.blog_posts(topic,title,body,created_at) values ('Personal growth','A promise small enough to keep on a hard day','You planned a long walk after work. Then dinner ran late, and now you have ten minutes before dark.

This is where it helps to decide ahead of time what counts on a hard day. A walk around the block still gets you out the door. It also gives you a chance to notice how you feel once you start.

Pick one promise you keep putting off. Write down the smallest version you would still be glad you did. Give it a place in your day, like the few minutes after you clear the dinner table.

At the end of the week, look back. Which part of the plan made it easier to show up? Keep that part when you make your next promise.',now() - interval '0 seconds');
insert into public.blog_posts(topic,title,body,created_at) values ('Relationships','Before you offer advice, ask one question','Someone you love starts telling you about a rough day. Halfway through the story, you already have a solution.

Let them finish. Then ask, “Would it help to talk through some ideas, or do you want me to listen for a while?” Give them a moment to decide.

If they want you to listen, try putting what you heard into your own words. “It sounds like you worked all week on that proposal and never got a chance to explain it. Did I get that right?”

Leave room for a correction. They might tell you the hardest part was walking into the meeting alone. Now you know what to ask about next.',now() - interval '1 seconds');
insert into public.blog_posts(topic,title,body,created_at) values ('Community','Make a specific offer to a neighbor','“Let me know if you need anything” leaves the other person with a job. They have to figure out what to ask for.

Start with something already on your calendar. If you’re heading to the grocery store on Saturday, ask a neighbor, “Can I pick up a few things for you while I’m there?”

A clear offer gives them a sense of what you have time for. Make it easy to decline, too. If they say they’re all set, let that be enough.

Think about the next seven days. Where could you make room for someone else in a routine you already have?',now() - interval '2 seconds');
commit;
