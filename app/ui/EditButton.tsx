import { MdEdit } from 'react-icons/md'
import { Cookie_EditCustomer } from '../constants';
import { SetCookie } from '../customers/state';

function EditButton({ CustomerId} : { CustomerId: number }) {
    const action = async (formData: FormData) => {
        "use server"
        await SetCookie(Cookie_EditCustomer, JSON.stringify({CustomerId: CustomerId, isEditMode: true}));
    }
    return (
        <form action={action}>
            <button type='submit'>
                <MdEdit
                    type='submit'
                    size={20}
                    className='align-center text-center'
                    color='grey'
                    style={{ cursor: 'pointer' }}
                />
            </button>
        </form>
    )
}

export default EditButton