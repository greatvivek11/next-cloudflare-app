import { useEffect, useRef } from 'react';
import { useFormState } from 'react-dom';
import { toast } from 'sonner';
import { type ActionResponse, AddCustomer } from '../action';

function useAddCustomer() {
  const initialState: ActionResponse = {
    success: true,
    message: '',
  };
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction] = useFormState(AddCustomer, initialState);

  const action = async (formData: FormData) => {
    formRef.current?.reset();
    (formRef.current?.elements[1] as HTMLInputElement).blur();
    formAction(formData);
  };

  useEffect(() => {
    if (state.message !== '') {
      if (!state.success) toast.error(state.message);
      else if (state.success) toast.success(state.message);
    }
  }, [state]);

  return {
    formRef,
    state,
    action,
  };
}

export default useAddCustomer;
