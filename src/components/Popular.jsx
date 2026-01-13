const Popular = () => {
  return (
    <>
      <div className="my-8">
        <div className="flex justify-between">
          <h1 className="text-3xl font-semibold">Popular things to do</h1>
          <a href="#">See All</a>
        </div>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          <div className="card image-full filter ">
            <figure>
              <img
                src="https://res.cloudinary.com/dpe7difs8/image/upload/v1768318639/mu_pz2mhs.png"
                alt="Shoes"
              />
            </figure>
            <div className="card-body justify-end">
              <div>
                <h2 className="card-title">Cruises</h2>
              </div>
            </div>
          </div>

          <div className="card image-full filter row-span-2 ">
            <figure>
              <img
                src="https://res.cloudinary.com/dpe7difs8/image/upload/v1768317434/samples/coffee.jpg"
                alt="Shoes"
              />
            </figure>
            <div className="card-body justify-end">
              <div>
                <h2 className="card-title">Beach Tours</h2>
              </div>
            </div>
          </div>

          <div className="card image-full filter col-span-2 ">
            <figure>
              <img
                src="https://res.cloudinary.com/dpe7difs8/image/upload/v1768318693/city_ljuhir.png"
                alt="Shoes"
              />
            </figure>
            <div className="card-body justify-end">
              <div>
                <h2 className="card-title">City Tours</h2>
              </div>
            </div>
          </div>

          <div className="card image-full filter ">
            <figure>
              <img
                src="https://res.cloudinary.com/dpe7difs8/image/upload/v1768318897/motel_i5u8dd.jpg"
                alt="Shoes"
              />
            </figure>
            <div className="card-body justify-end">
              <div>
                <h2 className="card-title">Museum Tour</h2>
              </div>
            </div>
          </div>

          <div className="card image-full filter ">
            <figure>
              <img
                src="https://res.cloudinary.com/dpe7difs8/image/upload/v1768318661/food_rwzh3o.png"
                alt="Shoes"
              />
            </figure>
            <div className="card-body justify-end">
              <div>
                <h2 className="card-title">Food</h2>
              </div>
            </div>
          </div>

          <div className="card image-full filter ">
            <figure>
              <img
                src="https://res.cloudinary.com/dpe7difs8/image/upload/v1768318703/hiking_toa8ep.png"
                alt="Shoes"
              />
            </figure>
            <div className="card-body justify-end">
              <div>
                <h2 className="card-title">Hiking</h2>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Popular;
