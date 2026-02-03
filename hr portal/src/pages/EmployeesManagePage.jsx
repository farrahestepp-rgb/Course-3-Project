import React, { useEffect, useState } from 'react';
import * as api from '../services/api';
import EmployeeForm from '../components/EmployeeForm';

export default function EmployeesManagePage() {
  const [employees, setEmployees] = useState([]);
  const [editing, setEditing] = useState(null);

  useEffect(()=>{ let mounted = true; api.getEmployees().then(list => mounted && setEmployees(list)); return ()=> mounted = false }, []);

  const refresh = async () => setEmployees(await api.getEmployees());
  const handleSave = async (data) => {
    if (data.id) await api.updateEmployee(data.id, data);
    else await api.createEmployee(data);
    await refresh();
    setEditing(null);
  };
  const handleDelete = async (id) => { await api.deleteEmployee(id); await refresh(); };

  return (
    <div>
      <h2>Manage Employees</h2>
      <div className="grid">
        <div>
          <div className="card">
            <button className="btn primary" onClick={()=>setEditing({})}>Add Employee</button>
            <div className="list">
              {employees.map(e => (
                <div key={e.id} className="card" style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                  <div>
                    <div><strong>{e.name}</strong></div>
                    <div className="meta">{e.title} • {e.email}</div>
                  </div>
                  <div>
                    <button className="btn" onClick={()=>setEditing(e)}>Edit</button>
                    <button className="btn danger" onClick={()=>handleDelete(e.id)}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div>
          {editing && <EmployeeForm initial={editing} onCancel={()=>setEditing(null)} onSave={handleSave} />}
        </div>
      </div>
    </div>
  );
}
