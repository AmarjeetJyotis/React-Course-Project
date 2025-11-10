import React from "react";
import { MdDelete } from "react-icons/md";
import { useContext } from "react";
import { PostList } from "../store/post-list-store";

export default function Post({ post }) {
  const { deletePost } = useContext(PostList);
  return (
    <div className="container mt-3 post-card">
      <div className="card" style={{ width: "18rem" }}>
        <div className="card-body">
          <h5 className="card-title">
            {post.title}
            <span
              className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
              onClick={() => deletePost(post.id)}
              style={{ cursor: "pointer" }} // optional styling for clickability
            >
              <MdDelete />
            </span>
          </h5>
          <p className="card-text">{post.body}</p>
          {post.tags &&
            post.tags.map((tag, index) => (
              <span key={index} className="badge text-bg-secondary me-1">
                {tag}
              </span>
            ))}
          <div className="alert alert-success" role="alert">
            This post has been reacted by {post.reaction} users!
          </div>
        </div>
      </div>
    </div>
  );
}
