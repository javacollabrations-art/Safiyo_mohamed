import { useCallback, useEffect, useReducer } from 'react';

const initialState = { data: null, loading: true, error: '' };

function reducer(state, action) {
  switch (action.type) {
    case 'START': return { ...state, loading: true, error: '' };
    case 'SUCCESS': return { data: action.payload, loading: false, error: '' };
    case 'ERROR': return { ...state, loading: false, error: action.payload };
    default: return state;
  }
}

export function useApi(request, dependencies = []) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const execute = useCallback(async () => {
    dispatch({ type: 'START' });
    try {
      const result = await request();
      dispatch({ type: 'SUCCESS', payload: result });
      return result;
    } catch (error) {
      dispatch({ type: 'ERROR', payload: error.userMessage || 'Unable to load data.' });
      return null;
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);

  useEffect(() => { execute(); }, [execute]);
  return { ...state, refetch: execute };
}
