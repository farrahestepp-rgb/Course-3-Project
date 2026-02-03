export const initialState = {
  requests: []
};

export function timeOffReducer(state, action) {
  switch (action.type) {
    case 'LOAD':
      return { ...state, requests: action.payload };
    case 'ADD_REQUEST':
      return { ...state, requests: [action.payload, ...state.requests] };
    case 'APPROVE':
      return { ...state, requests: state.requests.map(r => r.id === action.payload ? { ...r, status: 'approved' } : r) };
    case 'REJECT':
      return { ...state, requests: state.requests.map(r => r.id === action.payload ? { ...r, status: 'rejected' } : r) };
    default:
      return state;
  }
}
