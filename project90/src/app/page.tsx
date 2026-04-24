import Image from 'next/image';

const products = [
  {
    name: 'Wireless Headphones',
    price: '$99',
    image: '/Wireless.jpg',
  },
  {
    name: 'Smart Watch',
    price: '$149',
    image: '/watch.jpg',
  },
  {
    name: 'Portable Speaker',
    price: '$79',
    image: '/Bluetooth.jpg',
  },
];

const Home = () => {
  return (
    <main className="min-h-screen bg-white px-6 py-16">
      {/* Hero Section */}
      <section className="text-center mb-20">
        <h1 className="text-5xl font-extrabold text-gray-900">Welcome to TechStore</h1>
        <p className="mt-4 text-gray-600 text-lg">
          Discover premium electronics and accessories, delivered to your door.
        </p>
      </section>

      {/* Product Grid */}
      <section className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
        {products.map((product, index) => (
          <div
            key={index}
            className="bg-gray-50 rounded-lg shadow hover:shadow-md transition p-4"
          >
            <div className="relative w-full h-64 mb-4">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover rounded-md"
              />
            </div>
            <h3 className="text-xl font-semibold text-gray-900">{product.name}</h3>
            <p className="text-blue-600 font-medium text-lg mt-2">{product.price}</p>
            <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition">
              Add to Cart
            </button>
          </div>
        ))}
      </section>
    </main>
  );
};

export default Home;
