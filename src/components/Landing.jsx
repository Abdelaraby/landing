import { CiLocationOn } from "react-icons/ci";
import { SlCalender } from "react-icons/sl";
import { IoPersonSharp } from "react-icons/io5";
import { IoIosWarning } from "react-icons/io";

export default function Landing() {
  const boxStyle =
    "flex bg-gray-300 rounded-[10px] justify-center items-center gap-1 text-[12px] btn ";
  return (
    <>
      <div
        className=" bg-cover bg-center h-[80vh] flex flex-col justify-center items-center text-center relative mb-20"
        style={{
          backgroundImage: `url(https://res.cloudinary.com/dpe7difs8/image/upload/v1768318788/image_xucopz.png)`,
        }}
      >
        <div className="flex flex-col gap-4 mt-10 text-white">
          <h2 className=" font-bold text-4xl">Get Your Dream Vacation</h2>
          <p>
            Plan and book our perfect trip with expert advice, travel tips,
            destination <br /> information and inspiration from us
          </p>
        </div>
        <div className="absolute z-10 bg-white h-16 p-2 rounded -bottom-8 w-3xl flex justify-between items-center ">
          <div className={boxStyle}>
            <CiLocationOn />
            where are you going ?
          </div>
          <div className={boxStyle}>
            <SlCalender />
            check in date
          </div>
          <div className={boxStyle}>
            <SlCalender />
            check out date
          </div>
          <div className={boxStyle}>
            <IoPersonSharp />
            Guests
          </div>
          <button className="btn btn-primary w-28">Search</button>
        </div>
      </div>
      <div className="bg-yellow-400 h-16 w-full rounded flex justify-center items-center">
        <IoIosWarning />
        <div className="font-">
          Check the latest COVID-19 restrictions before you travel.
          <a href="#" className="text-blue-600 ml-1 ">
            Learn more
          </a>
        </div>
      </div>
    </>
  );
}
