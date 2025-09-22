export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
      <h1 className="text-4xl font-bold mb-4">Welcome to My Website</h1>
      <p className="text-lg text-gray-600 mb-6">This is the Home Page</p>
      <img
        src="/pic2.jpg"
        alt="Front Image"
        className="w-64 h-64 object-cover rounded-xl shadow-lg"
      />
    </main>
  );
}
