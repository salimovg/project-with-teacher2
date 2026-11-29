export default function RegisterPage() {
  return (
    <main className="max-w-md mx-auto py-16">
      <h1 className="text-3xl font-bold mb-8">Register</h1>
      <form className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Ism"
          className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-indigo-500"
        />
        <input
          type="email"
          placeholder="Email"
          className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-indigo-500"
        />
        <input
          type="password"
          placeholder="Parol"
          className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-indigo-500"
        />
        <button className="bg-indigo-600 text-white rounded-lg py-3 font-semibold hover:bg-indigo-700 transition">
          Ro'yxatdan o'tish
        </button>
      </form>
    </main>
  );
}