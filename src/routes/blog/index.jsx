import { Meta, Title } from '@solidjs/meta';
import PostList from '~/components/PostList';
import { listPage } from '~/lib/posts';

export default function Blog() {
  return (
    <>
      <Title>{"The Roast Log Journal | Brasswick Roasting Co. blog"}</Title>
      <Meta name="description" content={"Notes from the roastery: what we pay farms, how to read a roast curve, when to open a bag, how to brew it, Mabel the 1962 drum roaster, and Tuesday packing."} />
      <PostList {...listPage(1)} />
    </>
  );
}
