import MyNavbar from "./components/navbar";
import { useState } from "react";



function App() {

  const [search, setSearch] = useState("");

  const searchCountries = async () => {

  try {

    const response = await fetch(
      `https://restcountries.com/v3.1/name/${search}`
    );

    const data = await response.json();

    console.log(data);

  } catch (error) {

    console.log(error);

  }
};

  return (
    <div>

      <MyNavbar
        search={search}
        setSearch={setSearch}
        searchCountries={searchCountries}
      />

    </div>
  );
}

export default App;