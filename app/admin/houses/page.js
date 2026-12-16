import { q } from '@/lib/db';
import ResourceManager from '@/components/admin/ResourceManager';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'خانه‌ها | پنل مدیریت' };

export default async function AdminHousesPage() {
  const [rows, gangs, territories] = await Promise.all([
    q(
      `SELECT h.id, h.name, h.house_number, h.zone, h.power, h.price, h.status,
              h.territory_id, h.owner_gang_id
         FROM houses h ORDER BY h.territory_id ASC, h.id ASC LIMIT 400`
    ),
    q('SELECT id, name FROM gangs ORDER BY name ASC'),
    q('SELECT id, name FROM gang_territories ORDER BY name ASC'),
  ]);

  const gangOptions = gangs.map((g) => ({ value: g.id, label: g.name }));
  const territoryOptions = territories.map((t) => ({ value: t.id, label: t.name }));

  return (
    <div className="space-y-6">
      <header>
        <span className="kicker">مدیریت اومگا</span>
        <h1 className="mt-3 text-2xl font-extrabold text-white md:text-3xl">خانه‌ها</h1>
        <p className="mt-2 max-w-xl text-[13px] leading-7 text-muted">
          هر خانه به یک قلمرو و یک کلن مالک وصل است؛ قدرت خانه در محاسبه قدرت کل کلن اثر می‌گذارد.
        </p>
      </header>

      <ResourceManager
        resource="houses"
        title="فهرست خانه‌های شهر"
        description="خانه‌ها روی نقشه داخل قلمرو مادرشان نمایش داده می‌شوند."
        initialRows={rows}
        columns={[
          { key: 'id', label: 'شناسه', type: 'num' },
          { key: 'name', label: 'نام خانه' },
          { key: 'house_number', label: 'شماره' },
          { key: 'territory_id', label: 'قلمرو', type: 'lookup', options: territoryOptions },
          { key: 'owner_gang_id', label: 'کلن مالک', type: 'lookup', options: gangOptions },
          { key: 'power', label: 'قدرت', type: 'num' },
          { key: 'status', label: 'وضعیت', type: 'status' },
        ]}
        fields={[
          { key: 'name', label: 'نام خانه', type: 'text' },
          { key: 'house_number', label: 'شماره خانه', type: 'text' },
          { key: 'territory_id', label: 'قلمرو', type: 'select', options: territoryOptions },
          { key: 'owner_gang_id', label: 'کلن مالک', type: 'select', options: gangOptions },
          { key: 'zone', label: 'منطقه', type: 'text' },
          { key: 'power', label: 'قدرت', type: 'number' },
          { key: 'price', label: 'قیمت', type: 'number' },
          {
            key: 'status',
            label: 'وضعیت',
            type: 'select',
            options: [
              { value: 'owned', label: 'مالکیت‌شده' },
              { value: 'for_sale', label: 'برای فروش' },
              { value: 'seized', label: 'توقیف‌شده' },
            ],
          },
        ]}
      />
    </div>
  );
}
