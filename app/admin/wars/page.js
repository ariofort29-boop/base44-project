import { q } from '@/lib/db';
import ResourceManager from '@/components/admin/ResourceManager';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'جنگ‌ها | پنل مدیریت' };

export default async function AdminWarsPage() {
  const [rows, gangs, territories, houses] = await Promise.all([
    q(
      `SELECT id, attacker_gang_id, defender_gang_id, territory_id, house_id,
              scheduled_at, status, attacker_score, defender_score, winner_gang_id, notes
         FROM clan_wars ORDER BY scheduled_at DESC LIMIT 300`
    ),
    q('SELECT id, name FROM gangs ORDER BY name ASC'),
    q('SELECT id, name FROM gang_territories ORDER BY name ASC'),
    q('SELECT id, name, house_number FROM houses ORDER BY name ASC LIMIT 400'),
  ]);

  const gangOptions = gangs.map((g) => ({ value: g.id, label: g.name }));
  const territoryOptions = territories.map((t) => ({ value: t.id, label: t.name }));
  const houseOptions = houses.map((h) => ({
    value: h.id,
    label: `${h.name}${h.house_number ? ` #${h.house_number}` : ''}`,
  }));

  return (
    <div className="space-y-6">
      <header>
        <span className="kicker">مدیریت اومگا</span>
        <h1 className="mt-3 text-2xl font-extrabold text-white md:text-3xl">جنگ‌های کلن‌ها</h1>
        <p className="mt-2 max-w-xl text-[13px] leading-7 text-muted">
          زمان‌بندی نبردها، ثبت نتیجه و انتخاب کلن برنده. بردها و باخت‌ها به‌صورت خودکار در رده‌بندی کلن‌ها اعمال می‌شود.
        </p>
      </header>

      <ResourceManager
        resource="wars"
        title="فهرست جنگ‌ها"
        description="برای پایان یک جنگ، وضعیت را روی «پایان‌یافته» و کلن برنده را انتخاب کنید."
        initialRows={rows}
        columns={[
          { key: 'id', label: 'شناسه', type: 'num' },
          { key: 'attacker_gang_id', label: 'مهاجم', type: 'lookup', options: gangOptions },
          { key: 'defender_gang_id', label: 'مدافع', type: 'lookup', options: gangOptions },
          { key: 'territory_id', label: 'قلمرو', type: 'lookup', options: territoryOptions },
          { key: 'scheduled_at', label: 'زمان', type: 'datetime' },
          { key: 'status', label: 'وضعیت', type: 'status' },
          { key: 'winner_gang_id', label: 'برنده', type: 'lookup', options: gangOptions },
        ]}
        fields={[
          { key: 'attacker_gang_id', label: 'کلن مهاجم', type: 'select', options: gangOptions },
          { key: 'defender_gang_id', label: 'کلن مدافع', type: 'select', options: gangOptions },
          { key: 'territory_id', label: 'قلمرو هدف', type: 'select', options: territoryOptions },
          { key: 'house_id', label: 'خانه درگیر (اختیاری)', type: 'select', options: houseOptions },
          { key: 'scheduled_at', label: 'زمان برگزاری', type: 'datetime' },
          {
            key: 'status',
            label: 'وضعیت',
            type: 'select',
            options: [
              { value: 'scheduled', label: 'برنامه‌ریزی‌شده' },
              { value: 'live', label: 'در حال اجرا' },
              { value: 'finished', label: 'پایان‌یافته' },
              { value: 'cancelled', label: 'لغو شده' },
            ],
          },
          { key: 'attacker_score', label: 'امتیاز مهاجم', type: 'number' },
          { key: 'defender_score', label: 'امتیاز مدافع', type: 'number' },
          { key: 'winner_gang_id', label: 'کلن برنده', type: 'select', options: gangOptions },
          { key: 'notes', label: 'یادداشت مدیریت', type: 'textarea' },
        ]}
      />
    </div>
  );
}
