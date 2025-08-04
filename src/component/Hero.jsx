import myImage from '../assets/WhatsApp Image 2025-07-31 at 11.36.12_94ce04e3.jpg';

export default function Hero() {
    return (
        <section className='flex  flex-col md:flex-row justify-between items-center px-40 py-16'>
            <div className='max-w-xl'>
                <p className='text-blue-600 font-medium mb-2'>🚀 Jump start your Portfolio</p>
                <h2 className='text-8xl font-bold mb-4'>Jump start your crypto portfolio</h2>
                <p className='text-gray-700 mb-6'>
                    coinbase is the easiest place to buy and sell cryptocurrency. Sign up and get started today.
                </p>
                <div className='flex gap-3 items-center'>
                    <input type="email" placeholder='Email address' className='border border-gray-300 px-4  py-2 rounded w-64 ' />
                    <button className="bg-blue-600 text-white px-4 py-2 rounded">Get started</button>
                </div>
            </div>
            <img src={myImage} alt="phone" className='w-[300px] md:mt-0 md:w-[400px] '/>
        </section>
    )
}