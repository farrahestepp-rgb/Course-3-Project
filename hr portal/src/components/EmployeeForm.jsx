import React, { useState } from 'react';

export default function EmployeeForm({ initial = {}, onSave, onCancel }) {
  const [name, setName] = useState(initial.name || '');
  const [email, setEmail] = useState(initial.email || '');
  const [title, setTitle] = useState(initial.title || '');

  const submit = (e) => {
    e.preventDefault();
    onSave({ id: initial.id, name, email, title, personal: initial.personal || {} });
  };

  return (
    <form className="card form" onSubmit={submit}>
      <h4>{initial.id ? 'Edit' : 'Add'} Employee</h4>
      <label>
        Name<input value={name} onChange={e=>setName(e.target.value)} required />
      </label>
      <label>
        Email<input value={email} onChange={e=>setEmail(e.target.value)} type="email" required />
      </label>
      <label>
        Title<input value={title} onChange={e=>setTitle(e.target.value)} />
      </label>
      <div className="form-actions">
        <button className="btn" type="button" onClick={onCancel}>Cancel</button>
        <button className="btn primary" type="submit">Save</button>
      </div>
    </form>
  );
}
