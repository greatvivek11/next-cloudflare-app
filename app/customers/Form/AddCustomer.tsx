'use client'
import { useRef } from 'react';
import { AddCustomer } from '../action';

const AddCustomerForm = () => {
    const formRef = useRef<HTMLFormElement>(null);
    const action = async (formData: FormData) => {
        formRef.current?.reset();
        await AddCustomer(formData);
    }

    return (
        <>
            <form ref={formRef} action={action} className='flex my-2'>
                <input
                    required
                    className='border py-1 px-2 mx-2 rounded'
                    type="text"
                    id='CompanyName'
                    placeholder='Enter Company Name'
                    name="CompanyName" />
                <input
                    required
                    className='border py-1 px-2 mx-2 rounded'
                    type="text"
                    id='ContactName'
                    placeholder='Enter Contact Name'
                    name="ContactName" />
                <button
                    className='bg-green-600 hover:bg-green-700 text-white font-bold px-4 mx-2 rounded float-right'
                    type="submit">
                    Add
                </button>
            </form >
            
        </>
    )
}

export default AddCustomerForm