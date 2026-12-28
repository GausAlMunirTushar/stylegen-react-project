import { NavLink } from "react-router";

const Menu = () => {
  return (
    <div className="flex w-full justify-between">
      <ul className="flex gap-6 text-xl uppercase">
        <NavLink to="/products">Products</NavLink>
        <NavLink to="/category">Categories</NavLink>
      </ul>
      <ul className="text-xl">
        <NavLink to="/login">Login</NavLink>
      </ul>
    </div>
  );
};

export default Menu;
