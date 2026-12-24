
import { useEffect, useState } from "react";

const App = () => {
  const [setup, setSetup] = useState("");
  const [delivery, setDelivery] = useState("");
  const [isLoading, setsLoading] = useState(false);

  const fetchjokes = async () => {
    setsLoading(true);

    try {
      const response = await fetch(
        "https://v2.jokeapi.dev/joke/Any?blacklistFlags=sexist,explicit&type=twopart"
      );

      const data = await response.json();

      setSetup(data.setup);
      setDelivery(data.delivery);

    } catch (error) {
      console.log("Error fetching jokes");
      console.log(error.message);
    } finally {
      setsLoading(false);
    }
  };

  useEffect(() => {
    fetchjokes();
  }, []);

  return (
    <>
      {isLoading ? (
        <h1>Loading ...</h1>
      ) : (
        <div>
          <div>{setup}</div>
          <div>{delivery}</div>
        </div>
      )}
    </>
  );
};

export default App;
