'use client';

import { useState } from 'react';
import DepartmentCard from '@/components/DepartmentCard';
import ApplyModal from '@/components/ApplyModal';

export default function DepartmentsGrid({ departments, user }) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  const openModal = (department) => {
    setSelected(department);
    setOpen(true);
  };

  return (
    <>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {departments.map((department) => (
          <DepartmentCard key={department.id} department={department} onApply={openModal} />
        ))}
      </div>

      <ApplyModal
        open={open}
        onClose={() => setOpen(false)}
        departments={departments}
        defaultDepartmentId={selected ? selected.id : null}
        user={user}
      />
    </>
  );
}