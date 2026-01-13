const Inspiration = () => {
  return (
    <>
      <div className="my-8">
        <h1 className="text-3xl font-semibold">
          Get inspiration for your next trip
        </h1>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8">
          <div className="card image-full filter ">
            <figure>
              <img
                src="https://res.cloudinary.com/dpe7difs8/image/upload/v1768319016/top_dnweuu.jpg"
                alt="Shoes"
              />
            </figure>
            <div className="card-body justify-end">
              <div>
                <h2 className="card-title">
                  Sydeny’s 10 most fashionable 5 star hotels
                </h2>
                <p>
                  A card component has a figure, a body part, and inside body
                  there are title and actions parts
                </p>
              </div>
            </div>
          </div>

          <div className="card image-full filter ">
            <figure>
              <img
                src="https://res.cloudinary.com/dpe7difs8/image/upload/v1768318979/greecs_ouw67c.jpg"
                alt="Shoes"
              />
            </figure>
            <div className="card-body justify-end">
              <div>
                <h2 className="card-title">
                  Enjoy your vacation in best hotels of United Kingdom
                </h2>
                <p>
                  Top sites where you do not have to worry about being a vegan.
                  Our tourist guide is here...
                </p>
              </div>
            </div>
          </div>
          <div className="card image-full filter ">
            <figure>
              <img
                src="https://res.cloudinary.com/dpe7difs8/image/upload/v1768318975/inn_nruk9w.jpg"
                alt="Shoes"
              />
            </figure>
            <div className="card-body justify-end">
              <div>
                <h2 className="card-title">
                  World’s top destinations during and post covid timeline
                </h2>
                <p>
                  Pandemic is still intact and will be here for a longer time.
                  Here’s where your next destination...
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Inspiration;
