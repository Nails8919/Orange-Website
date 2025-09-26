function App() {
  return (
    <div className="bg-black text-white w-screen h-screen flex flex-col items-center justify-center gap-10">
      <div className="flex gap-2">
        <img
          className="h-48 relative -top-9 left-0"
          src="https://clipart-library.com/img/990750.png"
          alt=""
        />
        <h1 className="text-9xl emblema-one-regular">range</h1>
      </div>
      <input
        type="text"
        className="bg-orange-300 w-xl text-black h-8 relative -top-0 left-15 text-2xl"
      />
      <div className="flex items-center gap-12 relative -top-5 left-10">
        <button
          className="bg-amber-500 p-2 rounded-full hover:bg-blue-400 cursor-pointer"
          type="submit"
        >
          Search
        </button>
        <button
          className="bg-amber-500 p-2 rounded-full hover:bg-blue-400 cursor-pointer"
          type="submit"
        >
          Feeling Lucky
        </button>
      </div>
    </div>
  );
}

export default App;
