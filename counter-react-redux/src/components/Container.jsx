import React, { Children } from "react";

export default function Container({ children }) {
  return (
    <div>
    <div className="card" style={{width : "70%"}} >
        <div className="card-body">
         {children}
        </div>
      </div>
    </div>
  );
}
