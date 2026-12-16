'use client';

import { useState } from 'react';
import { Send } from 'lucide-react';
import ApplyModal from '@/components/ApplyModal';

export default function RecruitmentApply({ ad, user }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="btn btn-primary w-full">
        <Send size={15} />
        درخواست عضویت
      </button>

      <ApplyModal
        open={open}
        onClose={() => setOpen(false)}
        ads={[ad]}
        defaultAdId={ad.id}
        user={user}
      />
    </>
  );
}