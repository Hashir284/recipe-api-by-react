import "./App.css";
import { useEffect, useState } from "react";
import axios from "axios";
import Card from './component/card'

function App() {
  const [recipes, setRecipes] = useState([]);
  const [flagVar, setFlagVar] = useState(false);
  const apiRes = async () => {
    try {
      let api = await axios.get("https://dummyjson.com/recipes");
      setFlagVar(true);
      setRecipes(api.data.recipes);
      console.log((api.data.recipes));
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    apiRes();
  }, []);

  if (!flagVar) {
    return (
      <div>
        <h1 className="loading">Loading...</h1>
      </div>
    );
  }

  return <div className="container">
    {recipes.map((v, i)=>{
     return <Card key={i} props={v} />
    })}
  </div>;
}

export default App;
