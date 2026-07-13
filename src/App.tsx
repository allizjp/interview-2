function App() {
  return (
    <section className="w-screen h-screen flex items-center justify-center">
      <article className="prose text-center">
        <h1>Hello there</h1>
        <p className="text-blue-500">This is the starting point.</p>
        <hr />
        <section>
          <h2>Tech Stack:</h2>
          <ul className="list-none p-0 font-semibold">
            <li>Vite</li>
            <li>React</li>
            <li>TypeScript</li>
            <li>Tailwind CSS</li>
            <li>shadcn/ui</li>
          </ul>
        </section>
        <hr />
        <p>Happy coding! ✌️</p>
      </article>
    </section>
  );
}

export default App;
