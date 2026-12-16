import { q } from '@/lib/db';
import ResourceManager from '@/components/admin/ResourceManager';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'خریدهای اجباری | پنل مدیریت' };

export default async function AdminForcedPurchasesPage() {
  const [rows, gangs, houses] = await Promise.all([
    q(
      `SELECT id, house_id, previous_owner_gang_id, new_owner_gang_id,
              previous_owner_name, price, purchased_at, status, notes
         FROM forced_purchases ORDER BY purchased_at DESC LIMIT 300`
    ),
    q('SELECT id, name FROM gangs ORDER BY name ASC'),
    q('SELECT id, name, house_number FROM houses ORDER BY name ASC LIMIT 400'),
  ]);

  const gangOptions = gangs.map((g) => ({ value: g.id, label: g.name }));
  const houseOptions = houses.map((h) => ({
    value: h.id,
    label: `${h.name}${h.house_number ? ` #${h.house_number}` : ''}`,
  }));

  return (
    <div className="space-y-6">
      <header>
        <span className="kicker">مدیریت اومگا</span>
        <h1 className="mt-3 text-2xl font-extrabold text-white md:text-3xl">خریدهای اجباری</h1>
        <p className="mt-2 max-w-xl text-[13px] leading-7 text-muted">
          ثبت و ویرایش معاملات اجباری خانه‌ها؛ مالک قبلی، مالک جدید، قیمت و وضعیت معامله.
        </p>
      </header>

      <ResourceManager
        resource="forcedPurchases"
        title="فهرست معاملات اجباری"
        description="هر معامله به یک خانه و دو کلن (مالک قبلی و جدید) وصل می‌شود."
        initialRows={rows}
        columns={[
          { key: 'id', label: 'شناسه', type: 'num' },
          { key: 'house_id', label: 'خانه', type: 'lookup', options: houseOptions },
          { key: 'previous_owner_gang_id', label: 'مالک قبلی', type: 'lookup', options: gangOptions },
          { key: 'new_owner_gang_id', label: 'مالک جدید', type: 'lookup', options: gangOptions },
          { key: 'price', label: 'قیمت', type: 'num' },
          { key: 'purchased_at', label: 'تاریخ', type: 'datetime' },
          { key: 'status', label: 'وضعیت', type: 'status' },
        ]}
        fields={[
          { key: 'house_id', label: 'خانه', type: 'select', options: houseOptions },
          { key: 'previous_owner_gang_id', label: 'کلن مالک قبلی', type: 'select', options: gangOptions },
          { key: 'new_owner_gang_id', label: 'کلن مالک جدید', type: 'select', options: gangOptions },
          { key: 'previous_owner_name', label: 'نام مالک قبلی (متن)', type: 'text' },
          { key: 'price', label: 'قیمت معامله', type: 'number' },
          { key: 'purchased_at', label: 'تاریخ معامله', type: 'datetime' },
          {
            key: 'status',
            label: 'وضعیت',
            type: 'select',
            options: [
              { value: 'pending', label: 'در انتظار' },
              { value: 'completed', label: 'تکمیل‌شده' },
              { value: 'cancelled', label: 'لغوشده' },
            ],
          },
          { key: 'notes', label: 'یادداشت', type: 'textarea' },
        ]}
      />
    </div>
  );
}
