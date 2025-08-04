import Bitcoin from '../assets/bitcoin.jpg';
import chatIcon from '../assets/bar-chart.png';
import ETH from '../assets/ETH.jpg';
import btcash from '../assets/btcash.jpg';

export default function Body() {
  const coins = [
    { name: 'Bitcoin', symbol: 'BTC', icon: Bitcoin, price: '$39,019.24', change: '-0.98%', chart: chatIcon },
    { name: 'Ethereum', symbol: 'ETH', icon: ETH, price: '$2,867.08', change: '-4.17%', chart: chatIcon },
    { name: 'Bitcoin Cash', symbol: 'BCH', icon: btcash, price: '$554.74', change: '-2.53%', chart: chatIcon },
  ];

  return (
    <section className="px-4 sm:px-8 md:px-16 lg:px-40 py-16">
      <table className="w-full border-collapse text-center border border-gray-300 rounded-lg mt-8">
        <thead>
          <tr className="border-b text-gray-500 text-sm uppercase">
            <th className="px-4 py-2 text-center">#</th>
            <th className="px-4 py-2 text-center">Name</th>
            <th className="px-4 py-2 text-center">Price</th>
            <th className="px-4 py-2 text-center">Change</th>
            <th className="px-4 py-2 text-center">Chart</th>
            <th className="px-4 py-2 text-center">Trade</th>
          </tr>
        </thead>
        <tbody>
          {coins.map((coin, index) => (
            <tr key={index} className="border-b text-sm hover:bg-gray-50 text-center">
              <td className="py-4 px-2 text-center">{index + 1}</td>
              <td className="py-4 px-2 text-center">
                <div className="flex flex-row items-center justify-center gap-2">
                  <img src={coin.icon} alt={coin.name} className="w-6 h-6" />
                  <span className="font-bold">{coin.name}</span>
                  <span className="text-gray-500">{coin.symbol}</span>
                </div>
              </td>
              <td className="py-4 px-2 text-center">{coin.price}</td>
              <td className={`py-4 px-2 text-center ${parseFloat(coin.change) < 0 ? 'text-red-600' : 'text-green-600'}`}> 
                {coin.change}
              </td>
              <td className="py-4 px-2 text-center">
                <div className="flex items-center justify-center h-full">
                  <img src={coin.chart} alt={coin.name + ' chart'} className="w-16 h-auto" />
                </div>
              </td>
              <td className="py-4 px-2 text-center">
                <button className="bg-green-500 text-white px-4 py-2 rounded transition hover:bg-green-600">Buy</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
