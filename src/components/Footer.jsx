import { GiAirplaneDeparture } from "react-icons/gi";

const Footer = () => {
  return (
    <div className="bg-base-200">
      <div
        className="relative h-50 w-full bg-cover bg-center overflow-hidden my-20"
        style={{
          backgroundImage: `url(https://res.cloudinary.com/dpe7difs8/image/upload/v1768318693/city_ljuhir.png)`,
        }} // Corrected here
      >
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative flex items-center justify-between h-full px-6">
          <div className="text-white">
            <h1 className="text-4xl font-bold">Download Mobile App</h1>
            <p className="mt-2">
              Your description goes here. Add more info about the image or the
              topic.
            </p>
            <button className="btn btn-primary">Download</button>
          </div>
          <div className="hidden md:block w-1/2">
            <img
              src="https://res.cloudinary.com/dpe7difs8/image/upload/v1768318904/hand_h2lupf.png"
              alt="hand"
              className="w-full h-auto object-cover rounded-lg -rotate-19 "
            />
          </div>
        </div>
      </div>
      <div>
        <div className="flex flex-col justify-center items-center">
          <h1 className="text-3xl font-semibold">
            Explore the world with My Dream place
          </h1>
          <p className="text-blue-500">Discover new places and experiences</p>
        </div>
        <footer className="footer sm:footer-horizontal  text-base-content p-10 grid lg:grid-cols-5 gap-8">
          <div className="col-span-2">
            <aside className="flex">
              <GiAirplaneDeparture className="text-blue-600 text-3xl" />
              <div>
                <h1 className="text-3xl font-semibold">my Dream Place</h1>
                <br />
                <p className="text-[#6C757D]">
                  Your next goto companion for travel
                </p>
              </div>
            </aside>
          </div>
          <nav className="text-[10px]">
            <h6 className="footer-title">Company</h6>
            <a className="link link-hover">About</a>
            <a className="link link-hover">Jobs</a>
            <a className="link link-hover">Newsroom</a>
            <a className="link link-hover">Contact us</a>
          </nav>
          <nav className="text-[10px]">
            <h6 className="footer-title">Explore</h6>
            <a className="link link-hover">Australia</a>
            <a className="link link-hover">New Zealand</a>
            <a className="link link-hover">United State America (USA) </a>
            <a className="link link-hover">Greece</a>
            <a className="link link-hover">Maldives</a>
            <a className="link link-hover">Singapore</a>
            <a className="link link-hover text-blue-600">See more</a>
          </nav>
          <nav className="text-[10px]">
            <h6 className="footer-title">Terms and Policies</h6>
            <a className="link link-hover">Privacy</a>
            <a className="link link-hover">Terms of use</a>
            <a className="link link-hover">Acessibility</a>
            <a className="link link-hover">Reward system policy</a>
          </nav>
          <nav className="text-[10px]">
            <h6 className="footer-title">Help</h6>
            <a className="link link-hover">Cancel your booking</a>
            <a className="link link-hover">Use Coupon</a>
            <a className="link link-hover">Refund policies</a>
            <a className="link link-hover">International Travel Documents</a>
          </nav>
        </footer>
      </div>
    </div>
  );
};

export default Footer;
