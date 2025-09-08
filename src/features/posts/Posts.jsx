import React from "react";
import { useGetPostsQuery, useGetUsersQuery } from "./postsApi";

function Posts() {
  const { data: posts, error, isLoading } = useGetPostsQuery();
  const { data: users } = useGetUsersQuery();

  if (isLoading) return <p>Loading posts...</p>;
  if (error) return <p>Error loading posts</p>;

  return (
    <div>
      <h2>Posts</h2>
      <ul>
        {posts.slice(0, 5).map((post) => (
          <li key={post.id}>
            <strong>{post.title}</strong> - by{" "}
            {users?.find((u) => u.id === post.userId)?.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Posts;
