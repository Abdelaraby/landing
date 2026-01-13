const Cards = () => {
  return (
    <>
      <div className="flex flex-col gap-5 mb-7">
        <h1 className="text-3xl font-semibold">Enjoy your dream vacation</h1>
        <p className="font-normal text-[16px] w-152.5 text-[#333333]">
          Plan and book our perfect trip with expert advice, travel tips,
          destination information and inspiration from us
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        <div className="card bg-base-100 shadow-sm">
          <figure>
            <img
              src="https://res.cloudinary.com/dpe7difs8/image/upload/v1768318897/motel_i5u8dd.jpg"
              alt="Australia"
            />
          </figure>
          <div className="card-body">
            <h2 className="card-title">Australia</h2>
            <p>2246 properties</p>
          </div>
        </div>

        <div className="card bg-base-100 shadow-sm">
          <figure>
            <img
              src="https://res.cloudinary.com/dpe7difs8/image/upload/v1768317434/cld-sample-2.jpg"
              alt="Shoes"
            />
          </figure>
          <div className="card-body">
            <h2 className="card-title">Japan</h2>
            <p>1278 properties</p>
          </div>
        </div>

        <div className="card bg-base-100 shadow-sm">
          <figure>
            <img
              src="https://res.cloudinary.com/dpe7difs8/image/upload/v1768318975/inn_nruk9w.jpg"
              alt="Shoes"
            />
          </figure>
          <div className="card-body">
            <h2 className="card-title">New Zealand</h2>
            <p>480 properties</p>
          </div>
        </div>

        <div className="card bg-base-100 shadow-sm">
          <figure>
            <img
              src="https://res.cloudinary.com/dpe7difs8/image/upload/v1768318979/greecs_ouw67c.jpg"
              alt="Shoes"
            />
          </figure>
          <div className="card-body">
            <h2 className="card-title">Greece</h2>
            <p>320 properties</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Cards;
