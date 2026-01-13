const Hotels = () => {
  return (
    <>
      <div className="flex flex-col gap-5 mb-7 mt-4 ">
        <h1 className="text-3xl font-semibold">Enjoy your dream vacation</h1>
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
            <h2 className="card-title">Lakeside Motel Ware</h2>
            <p>2246 properties</p>
          </div>
        </div>

        <div className="card bg-base-100 shadow-sm">
          <figure>
            <img
              src="https://res.cloudinary.com/dpe7difs8/image/upload/v1768318693/city_ljuhir.png"
              alt="Shoes"
            />
          </figure>
          <div className="card-body">
            <h2 className="card-title">Recce Graham resort</h2>
            <p>1278 properties</p>
          </div>
        </div>

        <div className="card bg-base-100 shadow-sm">
          <figure>
            <img
              src="https://res.cloudinary.com/dpe7difs8/image/upload/v1768317433/cld-sample-4.jpg"
              alt="Shoes"
            />
          </figure>
          <div className="card-body">
            <h2 className="card-title">Fireside Dinners</h2>
            <p>480 properties</p>
          </div>
        </div>

        <div className="card bg-base-100 shadow-sm">
          <figure>
            <img
              src="https://res.cloudinary.com/dpe7difs8/image/upload/v1768318639/mu_pz2mhs.png"
              alt="Shoes"
            />
          </figure>
          <div className="card-body">
            <h2 className="card-title">Oculous Inn Stay</h2>
            <p>320 properties</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Hotels;
