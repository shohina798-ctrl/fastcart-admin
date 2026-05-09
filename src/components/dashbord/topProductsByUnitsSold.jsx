const TopProductsByUnitsSold = () => {
    let data = [
        {
            id: 1,
            img: '',
            name: "Men Grey Hoodie",
            price: "$49.90",
            units: 204 
        },
        {
            id: 2,
            img: '',
            name: "Men Grey Hoodie",
            price: "$49.90",
            units: 204 
        },
        {
            id: 3,
            img: '',
            name: "Men Grey Hoodie",
            price: "$49.90",
            units: 204 
        },
        {
            id: 4,
            img: '',
            name: "Men Grey Hoodie",
            price: "$49.90",
            units: 204 
        },
        {
            id: 5,
            img: '',
            name: "Men Grey Hoodie",
            price: "$49.90",
            units: 204 
        },
    ]
  return (
    <div className="w-[49%]">
        <div className='p-7 rounded-xl border-2 border-[#00000014]'>
            <b>Top Products by Units Sold</b>
            <table className='w-full'>
                <thead>
                    <tr className="flex justify-between text-gray-600 py-3">
                        <th className="w-[55%] text-left">Name</th>
                        <th className="w-[25%]">Price</th>
                        <th className="w-[25%]">Units</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((elem) => (
                        <tr key={elem.id} className="flex justify-between py-1 items-center">
                            <td className="w-[55%]">
                                <div className="flex items-center gap-3 font-[500]">
                                    <img src = {elem.img} alt="" className="bg-gray-200 w-10 h-10 rounded-xl"/>
                                    <p>{elem.name}</p>
                                </div>
                            </td>
                            <td className="w-[25%] text-center">{elem.price}</td>
                            <td className="w-[25%] text-center">{elem.units}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
  )
}

export default TopProductsByUnitsSold
