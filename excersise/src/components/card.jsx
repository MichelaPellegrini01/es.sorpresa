function CountryCard({ country }) {

    return (

        <div className="col-12 col-md-6 col-lg-4 mb-4">

            <div className="card h-100">

                <img className="card-img-top"
                    src={country.flags.png} alt={country.name.common} />

                <div className="card-body">

                    <h3 className="card-title">
                        {country.name.common}
                    </h3>

                    <p>
                        <span className="fw-bold">
                            Capitale:
                        </span>
                        {" "}
                        {country.capital}
                    </p>

                    <p>
                        <span className="fw-bold">
                            Popolazione:
                        </span>
                        {" "}
                        {country.population}
                    </p>

                    <p>
                        <span className="fw-bold">
                            Regione:
                        </span>
                        {" "}
                        {country.region}
                    </p>

                </div>

            </div>

        </div>

    );
}

export default CountryCard;