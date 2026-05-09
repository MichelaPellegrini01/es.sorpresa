import CountryCard from "./card";

function CountryList({ countries }) {

  return (

    <div className="container mt-5">

      <div className="row">

        {countries.map((country) => (

          <CountryCard
            key={country.cca3}
            country={country}
          />

        ))}

      </div>

    </div>

  );
}

export default CountryList;