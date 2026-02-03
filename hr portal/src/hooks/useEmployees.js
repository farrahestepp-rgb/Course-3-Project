import { useEffect, useState } from 'react';
import * as api from '../services/api';

export default function useEmployees() {
  const [employees, setEmployees] = useState([]);
  useEffect(() => {
    let mounted = true;
    api.getEmployees().then(list => mounted && setEmployees(list));
    return () => { mounted = false };
  }, []);
  return { employees };
}
