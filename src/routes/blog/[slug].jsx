import { Meta, Title } from '@solidjs/meta';
import { useParams } from '@solidjs/router';
import { getPost } from '~/lib/posts';

export default function Post() {
  const params = useParams();
  const post = getPost(params.slug);
  return (
    <>
      <Title>{post.title}</Title>
      <Meta name="description" content={post.description} />
<main id="main">
  <article class="post">
    <header class="page-hero post-hero">
      <div class="wrap post-wrap">
        <p class="kicker">The journal</p>
        <h1>{post.title}</h1>
        <p class="lead">{post.description}</p>
        <p class="post-meta"><span>Brasswick Roasting Co.</span><span>{post.date}</span></p>
      </div>
    </header>

    <div class="wrap post-wrap">
      <img class="post-lead" src={post.cover} alt={post.alt} width="1200" height="720" />

      <div class="post-body" innerHTML={post.content} />

      <p class="post-back"><a href="/blog/"><span aria-hidden="true">&larr;</span> Back to the journal</a></p>
    </div>
  </article>
</main>
    </>
  );
}
