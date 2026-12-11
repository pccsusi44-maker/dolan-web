
import { Outlet } from "react-router-dom";
import "./ArenaLayout.css";

function ArenaLayout() {
  return (
    <div className="arena-container">
      <Outlet />
    </div>
  );
}

export default ArenaLayout;
