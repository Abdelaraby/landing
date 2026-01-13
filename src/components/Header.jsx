import { GiAirplaneDeparture } from "react-icons/gi";
import Theme from "./Theme";

const Header = () => {
  return (
    <>
      <div className="">
        <div className="navbar bg-base-100 shadow-sm">
          <div className="navbar-start">
            <div className="dropdown">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost lg:hidden"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  {" "}
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h8m-8 6h16"
                  />{" "}
                </svg>
              </div>
              <ul
                tabIndex="-1"
                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
              >
                <li>
                  <a>Home</a>
                </li>

                <li>
                  <a>Discover</a>
                </li>
                <li>
                  <a>Activities</a>
                </li>
                <li>
                  <a>About</a>
                </li>
                <li>
                  <a>Contact</a>
                </li>
              </ul>
            </div>

            <div className="flex cursor-pointer justify-center items-center gap-3.5 font-bold text-xl  ">
              <a href="#">
                {" "}
                <GiAirplaneDeparture className="text-2xl text-blue-700" />
              </a>
              <a href="#">My Dream Place</a>
            </div>
          </div>
          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal px-1">
              <li>
                <a>Home</a>
              </li>

              <li>
                <a>Discover</a>
              </li>
              <li>
                <a>Activities</a>
              </li>
              <li>
                <a>About</a>
              </li>
              <li>
                <a>Contact</a>
              </li>
            </ul>
          </div>
          <div className="navbar-end ">
            <a className="btn">Register</a>
            <a className="btn btn-primary ml-2">Sign in</a>
            <Theme />
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
