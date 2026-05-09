import MyNavbar from "./components/navbar";
import { useState } from "react";
import CountryList from "./components/countrylist";



function App() {

  const [search, setSearch] = useState("");
const [countries, setCountries] = useState([]);

  const searchCountries = async () => {

  try {
const response = await fetch(`https://restcountries.com/v3.1/name/${search}`);
const data = await response.json();
setCountries(data);
} catch (error) {

    console.log(error);

  }
};

  return (
    <div>

      <MyNavbar search={search} setSearch={setSearch} searchCountries={searchCountries}/>

      <CountryList countries={countries} />

    </div>
  );
}

export default App;