import { IoLocation } from "react-icons/io5";
import { TbRoute } from "react-icons/tb";
import { IoPersonCircleOutline } from "react-icons/io5";
import { GiBalloons } from "react-icons/gi";

const About = () => {
  const superParent = "flex flex-col items-center gap-4 text-center";
  const parent = "flex flex-col items-center";
  const textStyle = "text-gray-600 text-xs leading-relaxed";
  return (
    <div className="mb-20 px-10">
      <h2 className="font-bold my-9 text-xl">Our Footprints</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className={superParent}>
          <div className={parent}>
            <IoLocation className="text-yellow-500 text-4xl" />
            <h1 className="font-bold text-sm mt-5">932M</h1>
            <p className={textStyle}>Total Donations</p>
          </div>
        </div>
        <div className={superParent}>
          <div className={parent}>
            <TbRoute className="text-yellow-500 text-4xl" />
            <h1 className="font-bold text-sm  mt-5"> 24M</h1>
            <p className={textStyle}>Campaigns Closed</p>
          </div>
        </div>
        <div className={superParent}>
          <div className={parent}>
            <IoPersonCircleOutline className="text-yellow-500 text-4xl" />
            <h1 className="font-bold text-sm mt-5"> 10M</h1>
            <p className={textStyle}>Happy People</p>
          </div>
        </div>
        <div className={superParent}>
          <div className={parent}>
            <GiBalloons className="text-yellow-500 text-4xl" />
            <h1 className="font-bold text-sm  mt-5">65M</h1>
            <p className={textStyle}>Our Volunteers</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
