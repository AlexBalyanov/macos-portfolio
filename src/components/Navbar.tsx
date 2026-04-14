import { navLinks } from "@constants/index.ts";

const Navbar = () => {
  return (
    <nav>
      <div>
        <img src="/images/logo.svg" alt="logo" loading="lazy" />
        <p className="font-bold">Портфолию Александра</p>

        <ul>
          {navLinks.map((item) => (
            <li key={item.id}>
              <p>{item.name}</p>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
