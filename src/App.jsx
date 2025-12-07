import { useState } from "react";
import "./App.css";
import { Banner } from "./components/Banner";
import { CardEvent } from "./components/CardEvent";
import { FormEvent } from "./components/FormEvent";
import { Theme } from "./components/Theme";

function App() {
  const themes = [
    { id: 1, name: "front-end" },
    { id: 2, name: "back-end" },
    { id: 3, name: "devops" },
    { id: 4, name: "artificial intelligence" },
    { id: 5, name: "data science" },
    { id: 6, name: "cloud" },
  ];
  const [events, setEvents] = useState([
    {
      cover:
        "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_1.png",
      theme: themes[0],
      date: new Date(),
      title: "Mulheres no front",
    },
  ]);

  function addEvent(event) {
    setEvents([...events, event]);
  }

  return (
    <>
      <main>
        <header>
          <img src="./logo.svg" alt="" />
        </header>
        <Banner />
        <FormEvent themes={themes} onSubmit={addEvent} />

        <section className="container">
          {themes.map((theme) => {
            if (
              !events.some((event) => {
                return event.theme.id === theme.id;
              })
            ) {
              return null;
            }
            return (
              <section key={theme.id}>
                <Theme data={theme} />

                <div className="events">
                  {events
                    .filter((event) => event.theme.id === theme.id)
                    .map((event, index) => (
                      <CardEvent event={event} key={index} />
                    ))}
                </div>
              </section>
            );
          })}
        </section>
      </main>
    </>
  );
}

export default App;
