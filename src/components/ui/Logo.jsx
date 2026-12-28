import { Link } from "react-router";

function Logo() {
  return (
    <div>
      <Link to="/">
        <img src="/logo.webp" className="w-36" />
      </Link>
    </div>
  );
}

export default Logo;
