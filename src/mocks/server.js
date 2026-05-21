import { http, HttpResponse } from "msw";
import { setupServer } from "msw/node";

let handlers = [
  http.get("https://api.chucknorris.io/jokes/random", () => {
    return HttpResponse.json({ value: "ha ha ha" }, { status: 200 });
  }),
  // http.post("...",()=>)
  http.get("http://localhost:3000/heroes", () => {
    return HttpResponse.json(
      [
        { id: 1, name: "Superman", strength: 25 },
        { id: 2, name: "Batman", strength: 18 },
        { id: 3, name: "Spiderman", strength: 20 },
      ],
      // If we change the status to 200 then no error will be thrown and the
      // test for error message will fail and the test for rendering heroes will pass
      { status: 500 },
      { error: "Failed to fetch heroes" },
    );
  }),
];

export let server = setupServer(...handlers);
