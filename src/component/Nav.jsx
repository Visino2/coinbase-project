 
export default function Nav() {
    return (
        <nav className="flex justify-between items-center px-8 py-4 shadow">
            <h1 className='text-blue-600 font-bold text-xl'>Coinbase</h1>
            <ul className='flex gap-6 text-sm'>
                <li>Prices</li>
                <li>Learn</li>
                <li>Individuals</li>
                <li>Businesses</li>
                <li>Developers</li>
                <li>Company</li>
            </ul>
            <div className="flex gap-4">  
                <button className="text-sm ">Sign in</button>
                <button className="bg-blue-600 text-white px-4 py-2 rounded text-sm">Get started</button>
            </div>
        </nav>
    );
}