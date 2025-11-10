import React, { use, useContext, useEffect, useState } from "react";
import Post from "./Post";
import { PostList as PostListData } from "../store/post-list-store";
import Welcome from "./Welcome";
import LodingSpinner from "./LodingSpinner";

export default function PostList() {
  const { postList, addInitialPost } = useContext(PostListData);
  const [fething, setFething] = useState(false);

  useEffect(() => {
    setFething(true);
    fetch("https://dummyjson.com/posts")
      .then((res) => res.json())
      .then((data) => {
        addInitialPost(data.posts);
        setFething(false);
      });
  }, []);

  return (
    <>
      {fething && <LodingSpinner />}
      {!fething && postList.length === 0 && <Welcome />}
      {!fething && postList.map((post) => (
        <Post key={post.id} post={post} />
      ))}
    </>
  );
}
