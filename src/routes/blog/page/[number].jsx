import { Meta, Title } from '@solidjs/meta';
import { useParams } from '@solidjs/router';
import PostList from '~/components/PostList';
import { listPage } from '~/lib/posts';

export default function BlogPage() {
  const params = useParams();
  return (
    <>
      <Title>{"The Roast Log Journal | Brasswick Roasting Co. blog"}</Title>
      <Meta name="description" content={"Notes from the roastery: what we pay farms, how to read a roast curve, when to open a bag, how to brew it, Mabel the 1962 drum roaster, and Tuesday packing."} />
      <PostList {...listPage(Number(params.number))} />
    </>
  );
}
