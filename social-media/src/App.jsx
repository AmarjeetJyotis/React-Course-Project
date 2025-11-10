import Header from "./components/Header";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import SideBar from "./components/SideBar";
import Footer from "./components/Footer";
import CreatePost from "./components/CreatePost";
import PostList from "./components/PostList";
import { useState } from "react";
import PostListProvider from "./store/post-list-store";

function App() {
  const [selectTab, setSelectTab] = useState("Home");
  return (
    <PostListProvider>
      <div className="app-container">
        <SideBar selectTab={selectTab} setSelectTab={setSelectTab} />
        <div className="content">
          <Header />
          {selectTab === "Home" ? <PostList /> : <CreatePost />}
          <Footer />
        </div>
      </div>
    </PostListProvider>
  );
}

export default App;
