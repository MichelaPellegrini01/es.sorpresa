import logo from "../assets/logo.png";

function MyNavbar({
  search,
  setSearch,
  searchCountries,
}) {
  return (

    <div className="colorNavbar py-3">

      <div className="container d-flex justify-content-between align-items-center">

        <div>
          <img src={logo} alt="logo miky's world" style={{width: "180px"}}/>
</div>

        <div className="d-flex">

          <input type="text" placeholder="Vivi il mondo e cerca..." className="form-control mx-2" value={search} onChange={(e) => setSearch(e.target.value) }/>

        <button className="btn btn-outline-light" onClick={searchCountries} >
            Search
          </button>

        </div>

      </div>

    </div>
  );
}

export default MyNavbar;