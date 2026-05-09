const RecentTransactions = () => {
    let list = ["Name", "Date", "Amount", "Status"]
    let products = [
        {
            id: 1,
            name: "Jagarnath S.",
            date: "24.05.2023",
            amount: "$124.97",
            status: true
        },
        {
            id: 2,
            name: "Jagarnath S.",
            date: "24.05.2023",
            amount: "$124.97",
            status: false
        },
        {
            id: 3,
            name: "Jagarnath S.",
            date: "24.05.2023",
            amount: "$124.97",
            status: true
        },
        {
            id: 4,
            name: "Jagarnath S.",
            date: "24.05.2023",
            amount: "$124.97",
            status: false
        },
        {
            id: 5,
            name: "Jagarnath S.",
            date: "24.05.2023",
            amount: "$124.97",
            status: true
        },
        {
            id: 6,
            name: "Jagarnath S.",
            date: "24.05.2023",
            amount: "$124.97",
            status: false
        }
    ]
  return (
    <div className="w-[49%]">
        <div className='p-7 rounded-xl border-2 border-[#00000014]'>
            <b>Recent Transactions</b>
            <table className='w-full'>
                <thead>
                    <tr className='flex justify-between text-gray-600 py-3 mr-4'>
                        {list.map((elem, index) => (
                            <th key={index}>{elem}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {products.map(elem => (
                        <tr key={elem.id} className='flex justify-between py-1'>
                            <td className='w-[25%] font-[500]'>{elem.name}</td>
                            <td className="w-[25%] text-left">{elem.date}</td>
                            <td className="text-left w-[30%] pl-3">{elem.amount}</td>
                            <td className='w-[13%] flex justify-center'>
                                <p className={`w-fit px-4 py-1 rounded-xl ${elem.status ? 'text-[#06A561] bg-[#C4F8E2]' : 'text-[#5A607F] bg-[#E6E9F4]'}`}>{elem.status ? 'Paid' : 'Pending'}</p>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
  )
}

export default RecentTransactions
