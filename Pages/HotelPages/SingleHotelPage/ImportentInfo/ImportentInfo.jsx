

const ImportentInfo = () => {

    return (
        <div className='grid grid-cols-1 md:grid-cols-8 md:gap-3 my-4 md:my-6 bg-white p-5 md:py-9 rounded-md shadow '>
            <div className="col-span-2">
                <h2 className='text-2xl my-3'>Important Information</h2>
            </div>
            <div className="col-span-6">
                <div className="ll mt-3">
                    <p className='text-black font-semibold text-sm md:text-base mb-3'>Additional (IF Need)</p>
                    <ul className="list-disc text-xs">
                        <li className=''>Fee for continental breakfast: approximately BDT 2000 per person</li>
                        <li className=''>Airport shuttle fee: BDT 2000 per vehicle (maximum occupancy 8)</li>
                        <li className=''>Airport shuttle fee per child: BDT 0 (from 1 to 12 years old)</li>
                        <li className=''>Rollaway bed fee: BDT 25.0 per night</li>
                    </ul>
                </div>
                <div className="ll mt-3">
                    <p className='text-black font-semibold text-sm md:text-base mb-3'>You need to be aware of</p>
                    <p className='text-xs'>Depending on the property policy, additional fees may be applicable.
                        For incidental costs, you might need to check in with a valid government-issued photo ID and a credit card, debit card, or cash deposit.
                        It is not possible to guarantee customized requests; they are contingent upon availability upon check-in and may be subject to additional fees.
                        Cash and debit cards are accepted at this property.
                        There is the option for cashless transactions.
                        A security system, a first aid kit, a smoke detector, and a fire extinguisher are among the propertys safety measures.</p>
                </div>
                <div className="ll mt-3">
                    <p className='text-black font-semibold text-sm md:text-base mb-3'>It is important to note</p>
                    <p className='text-xs'>Depending on the property policy, additional fees may be applicable.
                        For incidental costs, you might need to check in with a valid government-issued photo ID and a credit card, debit card, or cash deposit.
                        It is not possible to guarantee customized requests; they are contingent upon availability upon check-in and may be subject to additional fees.
                        Cash and debit cards are accepted at this property.
                        There is the option for cashless transactions.
                        A security system, a first aid kit, a smoke detector, and a fire extinguisher are among the propertys safety measures.</p>
                </div>
            </div>
        </div>
    )
}

export default ImportentInfo