import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [cities, setCities] = useState([]);
  const [name, setName] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    fetch("https://countriesnow.space/api/v0.1/countries")
      .then((res) => res.json())
      .then((json) => {
        const countryData = json.data.find((con) => con.country === "Iran");

        if (countryData) {
          setCities(countryData.cities);
        }
      });
  }, []);
  useEffect(() => {
    if (!name) return setSuggestions([]);

    const filterCities = cities.filter((city) => {
      return city.toLowerCase().includes(name.toLowerCase());
    });
    setSuggestions(filterCities);
  }, [name, cities]);

  const changeHandler = (event) => {
    const val = event.target.value;
    setName(val);
  };

  return (
    <>
      <div className="container">
        <input
          className="input"
          type="text"
          name="text"
          value={name}
          onChange={changeHandler}
        />
        <div className="show-city">
          {suggestions.map((val, index) => (
            <p key={index}>{val}</p>
          ))}
        </div>
      </div>
    </>
  );
}

export default App;
