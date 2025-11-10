import React, { use, useContext } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useRef } from "react";
import { PostList } from "./../store/post-list-store";

export default function CreatePost() {
  const { addPost } = useContext(PostList);
  const userIdElement = useRef();
  const postTitleElement = useRef();
  const postBodyElement = useRef();
  const reactionsElement = useRef();
  const tagsElement = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    const userId = userIdElement.current.value;
    const postTitle = postTitleElement.current.value;
    const postBody = postBodyElement.current.value;
    const reactions = reactionsElement.current.value;
    const tags = tagsElement.current.value.split(" ");

    userIdElement.current.value;
    postTitleElement.current.value;
    postBodyElement.current.value;
    reactionsElement.current.value;
    tagsElement.current.value;

    addPost(userId, postTitle, postBody, reactions, tags);
  };
  return (
    <div className="container mt-4">
      <form className="create-post" onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="userId" className="form-label">
            Enter your user id
          </label>
          <input
            type="text"
            ref={userIdElement}
            className="form-control"
            id="UserId"
            placeholder="Enter your user id"
          />
          <label htmlFor="title" className="form-label">
            Post Title
          </label>
          <input
            type="text"
            ref={postTitleElement}
            className="form-control"
            id="UserId"
            placeholder="Enter your post title"
          />
          <label htmlFor="body" className="form-label">
            Post Content
          </label>
          <textarea
            type="text"
            ref={postBodyElement}
            row="4"
            className="form-control"
            id="body"
            placeholder="Write your post here..."
          />
          <label htmlFor="reactions" className="form-label">
            Number of Reactions
          </label>
          <input
            type="text"
            ref={reactionsElement}
            className="form-control"
            id="reactions"
            placeholder="How many people reacted to your post?"
          />
          <label htmlFor="tags" className="form-label">
            Enter Your tags here!
          </label>
          <input
            type="text"
            ref={tagsElement}
            className="form-control"
            id="tags"
            placeholder="Enter your tags separated by space"
          />
        </div>
        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>
    </div>
  );
}
