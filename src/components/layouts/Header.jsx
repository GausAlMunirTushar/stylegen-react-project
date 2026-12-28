import Logo from "../ui/Logo";
import Menu from "./Menu";

function Header() {
  return (
    <header className="border-b border-gray-200">
      <div className="w-6xl mx-auto  py-4 flex items-center gap-6">
        <Logo />
        <Menu />
      </div>
    </header>
  );
}

export default Header;
