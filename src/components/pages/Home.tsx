import React, { useState } from "react";
import { secureRoute } from "../../hoc/SecureRoute";
import { Button } from "../atoms/Button";
import MyPosts from "./MyPosts";
import Explore from "./Explore";

const Home = () => {
  const tabList: { name: string; value: "myposts" | "explore" }[] = [
    { name: "My Posts", value: "myposts" },
    { name: "Explore", value: "explore" },
  ];
  const [tab, setTab] = useState<"myposts" | "explore">("myposts");
  return (
    <div>
      <div className="bg-slate-500 p-4 rounded-3xl mb-4 text-center w-fit">
        <div className="flex gap-2 justify-center">
          {tabList.map((item) => (
            <Button
              key={item.value}
              className={`px-4 py-2 rounded-2xl p-4 text-white ${
                tab === item.value ? "bg-blue-500 text-white " : "bg-gray-400"
              }`}
              onClick={() => setTab(item.value)}
              text={item.name}
            />
          ))}
        </div>
      </div>
      {tab === "myposts" && <MyPosts />}
      {tab === "explore" && <Explore />}
    </div>
  );
};

export default secureRoute(Home);
