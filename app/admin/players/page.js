import { q } from '@/lib/db';
import ResourceManager from '@/components/admin/ResourceManager';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'بازیکنان | پنل مدیریت' };

export default async function AdminPlayersPage() {
  const [rows, gangs, departments] = await Promise.all([
    q(
      `SELECT id, character_name, player_uid, avatar_url, rank_title, level,
              hours_played, gang_id, department_id, wealth, events_joined, status, created_at
         FROM players ORDER BY hours_played DESC LIMIT 300`
    ),
    q('SELECT id, name FROM gangs ORDER BY name ASC'),
    q('SELECT id, name_fa FROM departments ORDER BY sort_order ASC'),
  ]);

  const gangOptions = gangs.map((g) => ({ value: g.id, label: g.name }));
  const departmentOptions = departments.map((d) => ({ value: d.id, label: d.name_fa }));

  return (
    <div className="space-y-6">
      <header>
        <span className="kicker">مدیریت اومگا</span>
        <h1 className="mt-3 text-2xl font-extrabold text-white md:text-3xl">بازیکنان</h1>
        <p className="mt-2 max-w-xl text-[13px] leading-7 text-muted">
          مدیریت پروفایل بازیکنان سرور اومگا؛ سطح، ساعت بازی، گنگ، ارگان و وضعیت.
        </p>
      </header>

      <ResourceManager
        resource="players"
        title="فهرست بازیکنان (لیدربورد)"
        description="مرتب‌سازی بر اساس ساعت بازی؛ جدیدترین تغییرات با دکمه به‌روزرسانی بازیابی می‌شود."
        initialRows={rows}
        columns={[
          { key: 'id', label: 'شناسه', type: 'num' },
          { key: 'avatar_url', label: 'آواتار', type: 'image' },
          { key: 'character_name', label: 'نام کاراکتر' },
          { key: 'player_uid', label: 'UID' },
          { key: 'level', label: 'سطح', type: 'num' },
          { key: 'hours_played', label: 'ساعت بازی', type: 'num' },
          { key: 'wealth', label: 'دارایی', type: 'num' },
          { key: 'gang_id', label: 'گنگ', type: 'lookup', options: gangOptions },
          { key: 'department_id', label: 'ارگان', type: 'lookup', options: departmentOptions },
          { key: 'status', label: 'وضعیت', type: 'status' },
        ]}
        fields={[
          { key: 'character_name', label: 'نام کاراکتر', type: 'text' },
          { key: 'player_uid', label: 'UID بازیکن', type: 'text' },
          { key: 'avatar_url', label: 'آواتار (لینک)', type: 'url' },
          { key: 'rank_title', label: 'عنوان رتبه', type: 'text' },
          { key: 'level', label: 'سطح', type: 'number' },
          { key: 'hours_played', label: 'ساعت بازی', type: 'number' },
          { key: 'gang_id', label: 'گنگ', type: 'select', options: gangOptions },
          { key: 'department_id', label: 'ارگان', type: 'select', options: departmentOptions },
          { key: 'wealth', label: 'دارایی', type: 'number' },
          { key: 'events_joined', label: 'ایونت‌های شرکت‌شده', type: 'number' },
          {
            key: 'status',
            label: 'وضعیت',
            type: 'select',
            options: [
              { value: 'active', label: 'فعال' },
              { value: 'inactive', label: 'غیرفعال' },
            ],
          },
        ]}
      />
    </div>
  );
}
