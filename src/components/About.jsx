import { BsFillTicketPerforatedFill } from "react-icons/bs";
import { TbAirBalloon } from "react-icons/tb";
import { IoDiamondOutline } from "react-icons/io5";
import { BiSolidMedal } from "react-icons/bi";

const About = () => {
  const superParent = "flex flex-col items-center gap-6 text-center";

  const parent = "flex flex-col items-center gap-4";

  const iconParent = " p-6 rounded-2xl flex justify-center items-center";

  const textStyle = "text-gray-600 text-xs leading-relaxed";

  return (
    <div className="mb-20 px-10">
      <h2 className="font-bold my-9 text-xl">Why choose Us?</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className={superParent}>
          <div className={parent}>
            <div className={iconParent}>
              <BsFillTicketPerforatedFill className="text-yellow-500 text-4xl" />
            </div>
            <h1 className="font-bold text-sm">Ultimate flexibility</h1>
          </div>
          <p className={textStyle}>
            You are in control, with free cancellation and payment options to
            satisfy any plan or budget.
          </p>
        </div>

        <div className={superParent}>
          <div className={parent}>
            <div className={iconParent}>
              <TbAirBalloon className="text-yellow-500 text-4xl" />
            </div>
            <h1 className="font-bold text-sm"> Memorable experiences</h1>
          </div>
          <p className={textStyle}>
            Browse and book tours and activities so incredible, you'll want to
            tell your friends.
          </p>
        </div>

        <div className={superParent}>
          <div className={parent}>
            <div className={iconParent}>
              <IoDiamondOutline className="text-yellow-500 text-4xl" />
            </div>
            <h1 className="font-bold text-sm"> Quality at our core</h1>
          </div>
          <p className={textStyle}>
            High-quality standards. Millions of reviews. A tourz company.
          </p>
        </div>

        <div className={superParent}>
          <div className={parent}>
            <div className={iconParent}>
              <BiSolidMedal className="text-yellow-500 text-4xl" />
            </div>
            <h1 className="font-bold text-sm"> Award-winning support</h1>
          </div>
          <p className={textStyle}>
            New price? New plan? No problem. We're here to help, 24/7.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
